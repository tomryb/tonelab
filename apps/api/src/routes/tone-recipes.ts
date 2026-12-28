import { Router } from "express";
import { z } from "zod";
import { getLocalUser } from "../lib/local-user.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";
import { matchRecipeSteps } from "../lib/recipe-match.js";

export const toneRecipesRouter = Router();

const recipeQuerySchema = z.object({
  character: z.string().trim().max(100).optional(),
  ownedOnly: z.enum(["true", "false"]).optional(),
});

const recipeInputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  goal: z.string().trim().min(1).max(240),
  genre: z.string().trim().max(100).optional(),
  character: z.string().trim().max(100).optional(),
  description: z.string().trim().max(2000).optional(),
  steps: z
    .array(
      z.object({
        effectType: z.string().trim().min(1).max(100),
        explanation: z.string().trim().max(1000).optional(),
        alternatives: z.array(z.string().trim().max(100)).max(10).default([]),
        controlHints: z.record(z.string(), z.string().max(200)).optional(),
      }),
    )
    .min(1)
    .max(30),
});

toneRecipesRouter.get("/", async (request, response) => {
  const filters = parseRequest(recipeQuerySchema, request.query);
  const user = await getLocalUser();
  const [recipes, ownedGear] = await Promise.all([
    prisma.toneRecipe.findMany({
      where: {
        OR: [{ isPublic: true }, { userId: user.id }],
        ...(filters.character ? { character: filters.character } : {}),
      },
      include: { steps: { orderBy: { sortOrder: "asc" } } },
      orderBy: { name: "asc" },
    }),
    prisma.userGear.findMany({
      where: { userId: user.id, ownership: "OWNED" },
      include: { device: { include: { brand: true } } },
    }),
  ]);
  const matches = recipes.map((recipe) => {
    const steps = matchRecipeSteps(recipe.steps, ownedGear);
    const availableCount = steps.filter((step) => step.available).length;
    return {
      ...recipe,
      steps,
      matchPercent: Math.round((availableCount / steps.length) * 100),
      availableCount,
    };
  });
  const data =
    filters.ownedOnly === "true"
      ? matches.filter((recipe) => recipe.availableCount === recipe.steps.length)
      : matches;
  const characters = Array.from(
    new Set(recipes.map((recipe) => recipe.character).filter(Boolean)),
  ).sort() as string[];

  response.json({
    data,
    meta: {
      total: data.length,
      characters,
      ownedGearCount: ownedGear.length,
    },
  });
});

toneRecipesRouter.post("/", async (request, response) => {
  const input = parseRequest(recipeInputSchema, request.body);
  const user = await getLocalUser();
  const recipe = await prisma.toneRecipe.create({
    data: {
      userId: user.id,
      name: input.name,
      goal: input.goal,
      ...(input.genre ? { genre: input.genre } : {}),
      ...(input.character ? { character: input.character } : {}),
      ...(input.description ? { description: input.description } : {}),
      steps: {
        create: input.steps.map((step, sortOrder) => ({
          sortOrder,
          effectType: step.effectType,
          alternatives: step.alternatives,
          ...(step.explanation ? { explanation: step.explanation } : {}),
          ...(step.controlHints ? { controlHints: step.controlHints } : {}),
        })),
      },
    },
    include: { steps: { orderBy: { sortOrder: "asc" } } },
  });

  response.status(201).json({ data: recipe });
});
