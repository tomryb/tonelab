import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../lib/http-error.js";
import { getLocalUser } from "../lib/local-user.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";

export const userGearRouter = Router();

const createUserGearSchema = z.object({
  deviceId: z.string().min(1),
  nickname: z.string().trim().max(100).optional(),
  condition: z.string().trim().max(100).optional(),
  purchaseDate: z.iso.date().optional(),
  purchasePrice: z.coerce.number().nonnegative().optional(),
  currency: z.string().trim().length(3).toUpperCase().optional(),
  note: z.string().trim().max(4000).optional(),
});

userGearRouter.get("/", async (_request, response) => {
  const user = await getLocalUser();
  const gear = await prisma.userGear.findMany({
    where: { userId: user.id },
    include: {
      device: {
        include: {
          brand: true,
          category: true,
          powerRequirement: true,
          controls: { orderBy: { sortOrder: "asc" } },
        },
      },
      notes: { orderBy: { createdAt: "desc" }, take: 1 },
      photos: { where: { isPrimary: true }, take: 1 },
    },
    orderBy: { createdAt: "desc" },
  });

  response.json({
    data: gear.map((item) => ({
      ...item,
      purchaseDate: item.purchaseDate?.toISOString() ?? null,
      purchasePrice: item.purchasePrice?.toString() ?? null,
    })),
    meta: { total: gear.length },
  });
});

userGearRouter.post("/", async (request, response) => {
  const input = parseRequest(createUserGearSchema, request.body);
  const user = await getLocalUser();
  const device = await prisma.gearDevice.findUnique({ where: { id: input.deviceId } });

  if (!device) {
    throw new HttpError(404, "GEAR_NOT_FOUND", "Gear device was not found.");
  }

  const created = await prisma.userGear.create({
    data: {
      userId: user.id,
      deviceId: input.deviceId,
      ...(input.nickname ? { nickname: input.nickname } : {}),
      ...(input.condition ? { condition: input.condition } : {}),
      ...(input.purchaseDate ? { purchaseDate: new Date(input.purchaseDate) } : {}),
      ...(input.purchasePrice !== undefined ? { purchasePrice: input.purchasePrice } : {}),
      ...(input.currency ? { currency: input.currency } : {}),
      ...(input.note
        ? {
            notes: {
              create: {
                content: input.note,
              },
            },
          }
        : {}),
    },
    include: {
      device: {
        include: {
          brand: true,
          category: true,
        },
      },
      notes: true,
    },
  });

  response.status(201).json({
    data: {
      ...created,
      purchaseDate: created.purchaseDate?.toISOString() ?? null,
      purchasePrice: created.purchasePrice?.toString() ?? null,
    },
  });
});

userGearRouter.delete("/:id", async (request, response) => {
  const { id } = parseRequest(z.object({ id: z.string().min(1) }), request.params);
  const user = await getLocalUser();
  const usage = await prisma.pedalboardItem.count({
    where: { userGearId: id, board: { userId: user.id } },
  });

  if (usage > 0) {
    throw new HttpError(
      409,
      "USER_GEAR_IN_USE",
      "This gear is used by one or more pedalboards and cannot be deleted.",
    );
  }

  const powerUsage = await prisma.powerAssignment.count({
    where: { userGearId: id, supply: { userId: user.id } },
  });
  if (powerUsage > 0) {
    throw new HttpError(
      409,
      "USER_GEAR_IN_USE",
      "This gear has power assignments and cannot be deleted.",
    );
  }

  const deleted = await prisma.userGear.deleteMany({
    where: { id, userId: user.id },
  });

  if (deleted.count === 0) {
    throw new HttpError(404, "USER_GEAR_NOT_FOUND", "Gear item was not found in this collection.");
  }

  response.status(204).send();
});
