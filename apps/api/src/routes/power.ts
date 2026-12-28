import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../lib/http-error.js";
import { getLocalUser } from "../lib/local-user.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";

export const powerRouter = Router();

const outputSchema = z.object({
  number: z.number().int().positive(),
  maxMilliAmps: z.number().int().positive(),
  voltage: z.number().positive().max(100),
  currentType: z.enum(["AC", "DC"]),
  polarity: z.enum(["CENTER_NEGATIVE", "CENTER_POSITIVE"]).optional(),
  isolated: z.boolean().default(false),
  connector: z.string().trim().max(100).optional(),
});

const supplySchema = z.object({
  brand: z.string().trim().min(1).max(100),
  model: z.string().trim().min(1).max(100),
  notes: z.string().trim().max(2000).optional(),
  outputs: z.array(outputSchema).min(1).max(30),
});

const assignmentSchema = z.object({
  supplyId: z.string().min(1),
  outputId: z.string().min(1),
  userGearId: z.string().min(1),
});

powerRouter.get("/supplies", async (_request, response) => {
  const user = await getLocalUser();
  const supplies = await prisma.userPowerSupply.findMany({
    where: { userId: user.id },
    include: {
      outputs: {
        orderBy: { number: "asc" },
        include: {
          assignments: {
            include: {
              userGear: {
                include: {
                  device: {
                    include: {
                      brand: true,
                      powerRequirement: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    orderBy: { brand: "asc" },
  });

  response.json({
    data: supplies.map((supply) => ({
      ...supply,
      outputs: supply.outputs.map((output) => ({
        ...output,
        voltage: output.voltage.toString(),
        assignments: output.assignments.map((assignment) => ({
          ...assignment,
          userGear: {
            ...assignment.userGear,
            device: {
              ...assignment.userGear.device,
              powerRequirement: assignment.userGear.device.powerRequirement
                ? {
                    ...assignment.userGear.device.powerRequirement,
                    voltage:
                      assignment.userGear.device.powerRequirement.voltage?.toString() ?? null,
                  }
                : null,
            },
          },
        })),
      })),
    })),
    meta: { total: supplies.length },
  });
});

powerRouter.post("/supplies", async (request, response) => {
  const input = parseRequest(supplySchema, request.body);
  const outputNumbers = new Set(input.outputs.map((output) => output.number));

  if (outputNumbers.size !== input.outputs.length) {
    throw new HttpError(
      400,
      "DUPLICATE_POWER_OUTPUT",
      "Each power supply output must have a unique number.",
    );
  }

  const user = await getLocalUser();
  const supply = await prisma.userPowerSupply.create({
    data: {
      userId: user.id,
      brand: input.brand,
      model: input.model,
      ...(input.notes ? { notes: input.notes } : {}),
      outputs: {
        create: input.outputs.map((output) => ({
          number: output.number,
          maxMilliAmps: output.maxMilliAmps,
          voltage: output.voltage,
          currentType: output.currentType,
          isolated: output.isolated,
          ...(output.polarity ? { polarity: output.polarity } : {}),
          ...(output.connector ? { connector: output.connector } : {}),
        })),
      },
    },
    include: { outputs: true },
  });

  response.status(201).json({
    data: {
      ...supply,
      outputs: supply.outputs.map((output) => ({
        ...output,
        voltage: output.voltage.toString(),
      })),
    },
  });
});

powerRouter.post("/assignments", async (request, response) => {
  const input = parseRequest(assignmentSchema, request.body);
  const user = await getLocalUser();
  const [supply, output, userGear] = await Promise.all([
    prisma.userPowerSupply.findFirst({ where: { id: input.supplyId, userId: user.id } }),
    prisma.powerSupplyOutput.findFirst({
      where: { id: input.outputId, supplyId: input.supplyId },
    }),
    prisma.userGear.findFirst({ where: { id: input.userGearId, userId: user.id } }),
  ]);

  if (!supply || !output || !userGear) {
    throw new HttpError(
      404,
      "POWER_ASSIGNMENT_RESOURCE_NOT_FOUND",
      "The supply, output, or gear item was not found.",
    );
  }

  const assignment = await prisma.powerAssignment.create({
    data: {
      supplyId: supply.id,
      outputId: output.id,
      userGearId: userGear.id,
    },
  });

  response.status(201).json({ data: assignment });
});

powerRouter.delete("/assignments/:id", async (request, response) => {
  const { id } = parseRequest(z.object({ id: z.string().min(1) }), request.params);
  const user = await getLocalUser();
  const deleted = await prisma.powerAssignment.deleteMany({
    where: {
      id,
      supply: { userId: user.id },
    },
  });

  if (deleted.count === 0) {
    throw new HttpError(404, "POWER_ASSIGNMENT_NOT_FOUND", "Power assignment was not found.");
  }

  response.status(204).send();
});
