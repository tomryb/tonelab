import { Router } from "express";
import { z } from "zod";
import { getLocalUser } from "../lib/local-user.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";
import { extractToneIntent, rankToneRecipes } from "../lib/tone-assistant.js";

export const toneAssistantRouter = Router();

toneAssistantRouter.post("/recommend", async (request, response) => {
  const { prompt } = parseRequest(
    z.object({ prompt: z.string().trim().min(3).max(1000) }),
    request.body,
  );
  const user = await getLocalUser();
  const [recipes, ownedGear, feedback] = await Promise.all([
    prisma.toneRecipe.findMany({
      where: { OR: [{ isPublic: true }, { userId: user.id }] },
      include: { steps: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.userGear.findMany({
      where: { userId: user.id, ownership: "OWNED" },
      include: { device: { include: { brand: true } } },
    }),
    prisma.toneAssistantFeedback.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: { recipeId: true, rating: true, useful: true },
    }),
  ]);
  const recommendations = rankToneRecipes(prompt, recipes, ownedGear, feedback).slice(0, 3);

  response.json({
    data: {
      intent: extractToneIntent(prompt),
      recommendations,
      ownedGearCount: ownedGear.length,
      disclaimer:
        "Recommendations are deterministic starting points based on saved catalog data and owned gear.",
    },
  });
});

toneAssistantRouter.post("/feedback", async (request, response) => {
  const input = parseRequest(
    z.object({
      prompt: z.string().trim().min(3).max(1000),
      recipeId: z.string().optional(),
      rating: z.number().int().min(1).max(5),
      useful: z.boolean(),
      matchedTone: z.string().trim().max(500).optional(),
    }),
    request.body,
  );
  const user = await getLocalUser();
  const feedback = await prisma.toneAssistantFeedback.create({
    data: {
      userId: user.id,
      prompt: input.prompt,
      rating: input.rating,
      useful: input.useful,
      ...(input.recipeId ? { recipeId: input.recipeId } : {}),
      ...(input.matchedTone ? { matchedTone: input.matchedTone } : {}),
    },
  });

  response.status(201).json({ data: feedback });
});
