import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../lib/http-error.js";
import { getLocalUser } from "../lib/local-user.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";

export const communityRouter = Router();

const targetSchema = z.object({
  targetType: z.enum(["TONE_RECIPE", "PRESET", "PEDALBOARD"]),
  targetId: z.string().min(1),
});

async function assertPublicTarget(
  targetType: z.infer<typeof targetSchema>["targetType"],
  targetId: string,
) {
  const target =
    targetType === "TONE_RECIPE"
      ? await prisma.toneRecipe.findFirst({ where: { id: targetId, isPublic: true } })
      : targetType === "PRESET"
        ? await prisma.preset.findFirst({ where: { id: targetId, isPublic: true } })
        : await prisma.pedalboard.findFirst({ where: { id: targetId, isPublic: true } });

  if (!target) {
    throw new HttpError(404, "PUBLIC_CONTENT_NOT_FOUND", "Public community content was not found.");
  }
}

export function publicAuthor(user: {
  displayName: string;
  profile: {
    displayName: string;
    bio: string | null;
    location: string | null;
    isPublic: boolean;
  } | null;
}) {
  return {
    displayName: user.profile?.displayName ?? user.displayName,
    bio: user.profile?.isPublic ? user.profile.bio : null,
    location: user.profile?.isPublic ? user.profile.location : null,
  };
}

communityRouter.get("/discover", async (_request, response) => {
  const [recipes, presets, pedalboards] = await Promise.all([
    prisma.toneRecipe.findMany({
      where: { isPublic: true },
      include: { user: { include: { profile: true } }, steps: true },
      take: 12,
      orderBy: { updatedAt: "desc" },
    }),
    prisma.preset.findMany({
      where: { isPublic: true },
      include: {
        user: { include: { profile: true } },
        devices: { include: { gearDevice: { include: { brand: true } }, controlValues: true } },
      },
      take: 12,
      orderBy: { updatedAt: "desc" },
    }),
    prisma.pedalboard.findMany({
      where: { isPublic: true },
      include: {
        user: { include: { profile: true } },
        items: {
          include: {
            userGear: { include: { device: { include: { brand: true } } } },
          },
          orderBy: { sortOrder: "asc" },
        },
      },
      take: 12,
      orderBy: { updatedAt: "desc" },
    }),
  ]);

  const targets = [
    ...recipes.map((item) => ({ targetType: "TONE_RECIPE" as const, targetId: item.id })),
    ...presets.map((item) => ({ targetType: "PRESET" as const, targetId: item.id })),
    ...pedalboards.map((item) => ({ targetType: "PEDALBOARD" as const, targetId: item.id })),
  ];
  const [ratings, comments, favorites] = await Promise.all([
    prisma.communityRating.groupBy({
      by: ["targetType", "targetId"],
      _avg: { value: true },
      _count: true,
      where: { OR: targets },
    }),
    prisma.communityComment.groupBy({
      by: ["targetType", "targetId"],
      _count: true,
      where: { OR: targets },
    }),
    prisma.favorite.groupBy({
      by: ["targetType", "targetId"],
      _count: true,
      where: { OR: targets },
    }),
  ]);
  const getStats = (targetType: (typeof targets)[number]["targetType"], targetId: string) => {
    const rating = ratings.find(
      (item) => item.targetType === targetType && item.targetId === targetId,
    );
    const commentCount =
      comments.find((item) => item.targetType === targetType && item.targetId === targetId)
        ?._count ?? 0;
    const favoriteCount =
      favorites.find((item) => item.targetType === targetType && item.targetId === targetId)
        ?._count ?? 0;
    return {
      averageRating: rating?._avg.value ?? null,
      ratingCount: rating?._count ?? 0,
      commentCount,
      favoriteCount,
    };
  };

  response.json({
    data: {
      recipes: recipes.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        goal: item.goal,
        genre: item.genre,
        character: item.character,
        user: item.user ? publicAuthor(item.user) : null,
        steps: item.steps,
        stats: getStats("TONE_RECIPE", item.id),
      })),
      presets: presets.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        character: item.character,
        genre: item.genre,
        authorName: item.authorName,
        user: item.user ? publicAuthor(item.user) : null,
        devices: item.devices.map((device) => ({
          id: device.id,
          gearDevice: {
            id: device.gearDevice.id,
            name: device.gearDevice.name,
            brand: { name: device.gearDevice.brand.name },
          },
          controlValues: device.controlValues.map(({ controlName, value }) => ({
            controlName,
            value,
          })),
        })),
        stats: getStats("PRESET", item.id),
      })),
      pedalboards: pedalboards.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        user: publicAuthor(item.user),
        items: item.items.map((boardItem) => ({
          id: boardItem.id,
          sortOrder: boardItem.sortOrder,
          device: {
            id: boardItem.userGear.device.id,
            name: boardItem.userGear.device.name,
            brand: { name: boardItem.userGear.device.brand.name },
          },
        })),
        stats: getStats("PEDALBOARD", item.id),
      })),
    },
  });
});

communityRouter.get("/profile", async (_request, response) => {
  const user = await getLocalUser();
  const profile = await prisma.userProfile.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      displayName: user.displayName,
    },
  });
  response.json({ data: profile });
});

communityRouter.put("/profile", async (request, response) => {
  const input = parseRequest(
    z.object({
      displayName: z.string().trim().min(1).max(100),
      bio: z.string().trim().max(1000).optional(),
      location: z.string().trim().max(100).optional(),
      website: z.url().optional().or(z.literal("")),
      isPublic: z.boolean(),
    }),
    request.body,
  );
  const user = await getLocalUser();
  const profile = await prisma.userProfile.upsert({
    where: { userId: user.id },
    update: {
      displayName: input.displayName,
      bio: input.bio || null,
      location: input.location || null,
      website: input.website || null,
      isPublic: input.isPublic,
    },
    create: {
      userId: user.id,
      displayName: input.displayName,
      bio: input.bio || null,
      location: input.location || null,
      website: input.website || null,
      isPublic: input.isPublic,
    },
  });
  response.json({ data: profile });
});

communityRouter.put("/ratings", async (request, response) => {
  const input = parseRequest(
    targetSchema.extend({ value: z.number().int().min(1).max(5) }),
    request.body,
  );
  await assertPublicTarget(input.targetType, input.targetId);
  const user = await getLocalUser();
  const rating = await prisma.communityRating.upsert({
    where: {
      userId_targetType_targetId: {
        userId: user.id,
        targetType: input.targetType,
        targetId: input.targetId,
      },
    },
    update: { value: input.value },
    create: {
      userId: user.id,
      targetType: input.targetType,
      targetId: input.targetId,
      value: input.value,
    },
  });
  response.json({ data: rating });
});

communityRouter.post("/comments", async (request, response) => {
  const input = parseRequest(
    targetSchema.extend({ content: z.string().trim().min(1).max(2000) }),
    request.body,
  );
  await assertPublicTarget(input.targetType, input.targetId);
  const user = await getLocalUser();
  const comment = await prisma.communityComment.create({
    data: {
      userId: user.id,
      targetType: input.targetType,
      targetId: input.targetId,
      content: input.content,
    },
    include: { user: { select: { displayName: true, profile: true } } },
  });
  response.status(201).json({
    data: {
      id: comment.id,
      content: comment.content,
      createdAt: comment.createdAt,
      author: publicAuthor(comment.user),
    },
  });
});

communityRouter.get("/comments", async (request, response) => {
  const input = parseRequest(targetSchema, request.query);
  await assertPublicTarget(input.targetType, input.targetId);
  const comments = await prisma.communityComment.findMany({
    where: { targetType: input.targetType, targetId: input.targetId },
    include: { user: { select: { displayName: true, profile: true } } },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  response.json({
    data: comments.map((comment) => ({
      id: comment.id,
      content: comment.content,
      createdAt: comment.createdAt,
      author: publicAuthor(comment.user),
    })),
  });
});

communityRouter.put("/favorites", async (request, response) => {
  const input = parseRequest(targetSchema, request.body);
  await assertPublicTarget(input.targetType, input.targetId);
  const user = await getLocalUser();
  const favorite = await prisma.favorite.upsert({
    where: {
      userId_targetType_targetId: {
        userId: user.id,
        targetType: input.targetType,
        targetId: input.targetId,
      },
    },
    update: {},
    create: {
      userId: user.id,
      targetType: input.targetType,
      targetId: input.targetId,
    },
  });
  response.json({ data: favorite });
});

communityRouter.post("/reports", async (request, response) => {
  const input = parseRequest(
    z.object({
      gearDeviceId: z.string().min(1),
      message: z.string().trim().min(5).max(2000),
    }),
    request.body,
  );
  const [user, device] = await Promise.all([
    getLocalUser(),
    prisma.gearDevice.findUnique({ where: { id: input.gearDeviceId } }),
  ]);
  if (!device) {
    throw new HttpError(404, "GEAR_NOT_FOUND", "Gear device was not found.");
  }
  const report = await prisma.catalogReport.create({
    data: {
      userId: user.id,
      gearDeviceId: input.gearDeviceId,
      message: input.message,
    },
  });
  response.status(201).json({ data: report });
});

communityRouter.get("/reports", async (_request, response) => {
  const user = await getLocalUser();
  if (!user.isModerator) {
    throw new HttpError(403, "MODERATOR_REQUIRED", "Catalog moderation permission is required.");
  }
  const reports = await prisma.catalogReport.findMany({
    include: { user: { include: { profile: true } } },
    orderBy: { createdAt: "desc" },
  });
  response.json({ data: reports });
});

communityRouter.put("/reports/:id", async (request, response) => {
  const { id, status } = parseRequest(
    z.object({
      id: z.string().min(1),
      status: z.enum(["ACCEPTED", "REJECTED"]),
    }),
    { ...request.params, ...request.body },
  );
  const user = await getLocalUser();
  if (!user.isModerator) {
    throw new HttpError(403, "MODERATOR_REQUIRED", "Catalog moderation permission is required.");
  }
  const report = await prisma.catalogReport.update({
    where: { id },
    data: { status, reviewedAt: new Date() },
  });
  response.json({ data: report });
});

communityRouter.put("/publish/:targetType/:targetId", async (request, response) => {
  const input = parseRequest(targetSchema.extend({ isPublic: z.boolean() }), {
    ...request.params,
    ...request.body,
  });
  const user = await getLocalUser();
  let updated: unknown;

  if (input.targetType === "TONE_RECIPE") {
    const result = await prisma.toneRecipe.updateMany({
      where: { id: input.targetId, userId: user.id },
      data: { isPublic: input.isPublic },
    });
    updated = result.count > 0;
  } else if (input.targetType === "PRESET") {
    const result = await prisma.preset.updateMany({
      where: { id: input.targetId, userId: user.id },
      data: { isPublic: input.isPublic },
    });
    updated = result.count > 0;
  } else {
    const result = await prisma.pedalboard.updateMany({
      where: { id: input.targetId, userId: user.id },
      data: { isPublic: input.isPublic },
    });
    updated = result.count > 0;
  }

  if (!updated) {
    throw new HttpError(404, "OWNED_CONTENT_NOT_FOUND", "Owned content was not found.");
  }

  response.status(204).send();
});
