import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../lib/http-error.js";
import { getLocalUser } from "../lib/local-user.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";

export const pedalboardsRouter = Router();

const boardInputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional(),
});

const itemInputSchema = z.object({
  userGearId: z.string().min(1),
});

const orderSchema = z.object({
  itemIds: z.array(z.string().min(1)).min(1).max(100),
});

const settingSchema = z.object({
  controlName: z.string().trim().min(1).max(100),
  value: z.string().trim().min(1).max(100),
});

const boardInclude = {
  items: {
    orderBy: { sortOrder: "asc" as const },
    include: {
      userGear: {
        include: {
          device: {
            include: {
              brand: true,
              category: true,
              controls: { orderBy: { sortOrder: "asc" as const } },
            },
          },
        },
      },
      settings: { orderBy: { controlName: "asc" as const } },
    },
  },
} as const;

pedalboardsRouter.get("/", async (_request, response) => {
  const user = await getLocalUser();
  const boards = await prisma.pedalboard.findMany({
    where: { userId: user.id },
    include: boardInclude,
    orderBy: { updatedAt: "desc" },
  });

  response.json({ data: boards, meta: { total: boards.length } });
});

pedalboardsRouter.post("/", async (request, response) => {
  const input = parseRequest(boardInputSchema, request.body);
  const user = await getLocalUser();
  const board = await prisma.pedalboard.create({
    data: {
      userId: user.id,
      name: input.name,
      ...(input.description ? { description: input.description } : {}),
    },
    include: boardInclude,
  });

  response.status(201).json({ data: board });
});

pedalboardsRouter.post("/:boardId/items", async (request, response) => {
  const { boardId } = parseRequest(z.object({ boardId: z.string().min(1) }), request.params);
  const { userGearId } = parseRequest(itemInputSchema, request.body);
  const user = await getLocalUser();
  const [board, userGear] = await Promise.all([
    prisma.pedalboard.findFirst({ where: { id: boardId, userId: user.id } }),
    prisma.userGear.findFirst({ where: { id: userGearId, userId: user.id } }),
  ]);

  if (!board || !userGear) {
    throw new HttpError(
      404,
      !board ? "PEDALBOARD_NOT_FOUND" : "USER_GEAR_NOT_FOUND",
      !board ? "Pedalboard was not found." : "Gear item was not found in this collection.",
    );
  }

  const item = await prisma.$transaction(async (transaction) => {
    await transaction.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${boardId}))`;
    const latestItem = await transaction.pedalboardItem.aggregate({
      where: { boardId },
      _max: { sortOrder: true },
    });
    const created = await transaction.pedalboardItem.create({
      data: {
        boardId,
        userGearId,
        sortOrder: (latestItem._max.sortOrder ?? -1) + 1,
      },
      include: {
        userGear: {
          include: {
            device: {
              include: {
                brand: true,
                category: true,
                controls: { orderBy: { sortOrder: "asc" } },
              },
            },
          },
        },
        settings: true,
      },
    });
    await syncSignalConnections(transaction, boardId);
    await transaction.pedalboard.update({
      where: { id: boardId },
      data: { updatedAt: new Date() },
    });
    return created;
  });

  response.status(201).json({ data: item });
});

pedalboardsRouter.put("/:boardId/order", async (request, response) => {
  const { boardId } = parseRequest(z.object({ boardId: z.string().min(1) }), request.params);
  const { itemIds } = parseRequest(orderSchema, request.body);
  const user = await getLocalUser();
  const board = await prisma.pedalboard.findFirst({
    where: { id: boardId, userId: user.id },
    include: { items: true },
  });

  if (!board) {
    throw new HttpError(404, "PEDALBOARD_NOT_FOUND", "Pedalboard was not found.");
  }

  const boardItemIds = new Set(board.items.map((item) => item.id));
  if (
    itemIds.length !== boardItemIds.size ||
    new Set(itemIds).size !== itemIds.length ||
    itemIds.some((id) => !boardItemIds.has(id))
  ) {
    throw new HttpError(
      400,
      "INVALID_PEDALBOARD_ORDER",
      "Order must contain every board item once.",
    );
  }

  await prisma.$transaction(async (transaction) => {
    await Promise.all(
      board.items.map((item, index) =>
        transaction.pedalboardItem.update({
          where: { id: item.id },
          data: { sortOrder: -(index + 1) },
        }),
      ),
    );
    await Promise.all(
      itemIds.map((id, index) =>
        transaction.pedalboardItem.update({
          where: { id },
          data: { sortOrder: index },
        }),
      ),
    );
    const orderedItems = await transaction.pedalboardItem.findMany({
      where: { boardId },
      orderBy: { sortOrder: "asc" },
      select: { id: true },
    });
    await transaction.pedalboardConnection.deleteMany({ where: { boardId, type: "SIGNAL" } });
    await createSignalConnections(
      transaction,
      boardId,
      orderedItems.map((item) => item.id),
    );
    await transaction.pedalboard.update({
      where: { id: boardId },
      data: { updatedAt: new Date() },
    });
  });

  response.status(204).send();
});

pedalboardsRouter.put("/:boardId/items/:itemId/settings", async (request, response) => {
  const params = parseRequest(
    z.object({ boardId: z.string().min(1), itemId: z.string().min(1) }),
    request.params,
  );
  const input = parseRequest(settingSchema, request.body);
  const user = await getLocalUser();
  const item = await prisma.pedalboardItem.findFirst({
    where: {
      id: params.itemId,
      boardId: params.boardId,
      board: { userId: user.id },
    },
  });

  if (!item) {
    throw new HttpError(404, "PEDALBOARD_ITEM_NOT_FOUND", "Pedalboard item was not found.");
  }

  const setting = await prisma.pedalboardSetting.upsert({
    where: {
      itemId_controlName: {
        itemId: params.itemId,
        controlName: input.controlName,
      },
    },
    update: { value: input.value },
    create: {
      itemId: params.itemId,
      controlName: input.controlName,
      value: input.value,
    },
  });

  await prisma.pedalboard.update({
    where: { id: params.boardId },
    data: { updatedAt: new Date() },
  });
  response.json({ data: setting });
});

async function syncSignalConnections(
  transaction: Parameters<Parameters<typeof prisma.$transaction>[0]>[0],
  boardId: string,
) {
  const items = await transaction.pedalboardItem.findMany({
    where: { boardId },
    orderBy: { sortOrder: "asc" },
    select: { id: true },
  });
  await transaction.pedalboardConnection.deleteMany({ where: { boardId, type: "SIGNAL" } });
  await createSignalConnections(
    transaction,
    boardId,
    items.map((item) => item.id),
  );
}

async function createSignalConnections(
  transaction: Parameters<Parameters<typeof prisma.$transaction>[0]>[0],
  boardId: string,
  itemIds: string[],
) {
  if (itemIds.length < 2) {
    return;
  }

  await transaction.pedalboardConnection.createMany({
    data: itemIds.slice(0, -1).map((fromItemId, index) => ({
      boardId,
      fromItemId,
      toItemId: itemIds[index + 1] as string,
      type: "SIGNAL",
    })),
  });
}
