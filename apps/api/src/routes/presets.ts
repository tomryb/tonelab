import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../lib/http-error.js";
import { getLocalUser } from "../lib/local-user.js";
import { parseRequest } from "../lib/parse-request.js";
import { getPresetAvailability } from "../lib/preset-availability.js";
import { prisma } from "../lib/prisma.js";

export const presetsRouter = Router();

const presetInputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).optional(),
  character: z.string().trim().max(100).optional(),
  genre: z.string().trim().max(100).optional(),
  devices: z
    .array(
      z.object({
        userGearId: z.string().min(1),
        values: z
          .array(
            z.object({
              controlName: z.string().trim().min(1).max(100),
              value: z.string().trim().min(1).max(100),
            }),
          )
          .max(50),
      }),
    )
    .min(1)
    .max(20),
});

const presetInclude = {
  devices: {
    orderBy: { sortOrder: "asc" as const },
    include: {
      gearDevice: {
        include: {
          brand: true,
          category: true,
          controls: { orderBy: { sortOrder: "asc" as const } },
        },
      },
      controlValues: { orderBy: { controlName: "asc" as const } },
    },
  },
} as const;

presetsRouter.get("/", async (_request, response) => {
  const user = await getLocalUser();
  const [presets, ownedGear] = await Promise.all([
    prisma.preset.findMany({
      where: { OR: [{ isPublic: true }, { userId: user.id }] },
      include: presetInclude,
      orderBy: [{ isPublic: "desc" }, { name: "asc" }],
    }),
    prisma.userGear.findMany({
      where: { userId: user.id, ownership: "OWNED" },
      select: { deviceId: true },
    }),
  ]);
  const ownedDeviceIds = new Set(ownedGear.map((item) => item.deviceId));

  response.json({
    data: presets.map((preset) => ({
      ...preset,
      ...getPresetAvailability(
        preset.devices.map((device) => device.gearDeviceId),
        ownedDeviceIds,
      ),
    })),
    meta: { total: presets.length, ownedDeviceCount: ownedDeviceIds.size },
  });
});

presetsRouter.post("/", async (request, response) => {
  const input = parseRequest(presetInputSchema, request.body);
  const user = await getLocalUser();
  const userGearItems = await prisma.userGear.findMany({
    where: {
      id: { in: input.devices.map((device) => device.userGearId) },
      userId: user.id,
      ownership: "OWNED",
    },
  });
  const gearById = new Map(userGearItems.map((item) => [item.id, item]));

  if (gearById.size !== input.devices.length) {
    throw new HttpError(
      404,
      "USER_GEAR_NOT_FOUND",
      "One or more preset devices were not found in this collection.",
    );
  }

  const preset = await prisma.preset.create({
    data: {
      userId: user.id,
      name: input.name,
      authorName: user.displayName,
      ...(input.description ? { description: input.description } : {}),
      ...(input.character ? { character: input.character } : {}),
      ...(input.genre ? { genre: input.genre } : {}),
      devices: {
        create: input.devices.map((device, sortOrder) => ({
          gearDeviceId: gearById.get(device.userGearId)?.deviceId as string,
          sortOrder,
          controlValues: {
            create: device.values.map((value) => ({
              controlName: value.controlName,
              value: value.value,
            })),
          },
        })),
      },
    },
    include: presetInclude,
  });

  response.status(201).json({ data: preset });
});
