import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../lib/http-error.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";

export const gearRouter = Router();

const gearQuerySchema = z.object({
  search: z.string().trim().max(100).optional(),
  category: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

gearRouter.get("/", async (request, response) => {
  const { search, category, page, limit } = parseRequest(gearQuerySchema, request.query);
  const where = {
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { effectType: { contains: search, mode: "insensitive" as const } },
            { brand: { name: { contains: search, mode: "insensitive" as const } } },
          ],
        }
      : {}),
    ...(category ? { category: { slug: category } } : {}),
  };

  const [devices, total, categories] = await prisma.$transaction([
    prisma.gearDevice.findMany({
      where,
      include: {
        brand: true,
        category: true,
        powerRequirement: true,
      },
      orderBy: [{ brand: { name: "asc" } }, { name: "asc" }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.gearDevice.count({ where }),
    prisma.gearCategory.findMany({ orderBy: { name: "asc" } }),
  ]);

  response.json({
    data: devices.map(serializeGearDevice),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      categories,
    },
  });
});

gearRouter.get("/:id", async (request, response) => {
  const { id } = parseRequest(z.object({ id: z.string().min(1) }), request.params);
  const device = await prisma.gearDevice.findUnique({
    where: { id },
    include: {
      brand: true,
      category: true,
      controls: { orderBy: { sortOrder: "asc" } },
      specifications: { orderBy: { name: "asc" } },
      powerRequirement: true,
      connectors: true,
      manuals: true,
      sources: true,
    },
  });

  if (!device) {
    throw new HttpError(404, "GEAR_NOT_FOUND", "Gear device was not found.");
  }

  response.json({ data: serializeGearDevice(device) });
});

function serializeGearDevice<
  T extends { powerRequirement?: { voltage: { toString(): string } | null } | null },
>(device: T) {
  return {
    ...device,
    powerRequirement: device.powerRequirement
      ? {
          ...device.powerRequirement,
          voltage: device.powerRequirement.voltage?.toString() ?? null,
        }
      : null,
  };
}
