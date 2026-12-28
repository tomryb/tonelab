import bcrypt from "bcryptjs";
import { Router } from "express";
import { z } from "zod";
import {
  authStorage,
  clearSessionCookie,
  createSessionToken,
  setSessionCookie,
} from "../lib/auth-session.js";
import { HttpError } from "../lib/http-error.js";
import { parseRequest } from "../lib/parse-request.js";
import { prisma } from "../lib/prisma.js";
import { createRateLimiter } from "../lib/rate-limit.js";

export const authRouter = Router();

const credentialsSchema = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8).max(128),
  displayName: z.string().trim().min(2).max(100).optional(),
});

// Compared against when the account does not exist so response time does not reveal it.
const decoyPasswordHash = bcrypt.hashSync("tonelab-decoy-password", 12);

const credentialsLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 20 });

function isUniqueConstraintError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}

authRouter.post("/signup", credentialsLimiter, async (request, response) => {
  const input = parseRequest(credentialsSchema, request.body);
  const passwordHash = await bcrypt.hash(input.password, 12);
  let user: Awaited<ReturnType<typeof prisma.user.create>>;
  try {
    user = await prisma.user.create({
      data: {
        email: input.email,
        displayName: input.displayName ?? input.email.split("@")[0] ?? "ToneLab user",
        passwordHash,
      },
    });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      throw new HttpError(409, "AUTH_EMAIL_EXISTS", "An account with this email already exists.");
    }
    throw error;
  }
  setSessionCookie(response, createSessionToken(user.id));
  response
    .status(201)
    .json({ data: { id: user.id, email: user.email, displayName: user.displayName } });
});

authRouter.post("/login", credentialsLimiter, async (request, response) => {
  const input = parseRequest(credentialsSchema, request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  const passwordMatches = await bcrypt.compare(
    input.password,
    user?.passwordHash ?? decoyPasswordHash,
  );
  if (!user?.passwordHash || !passwordMatches) {
    throw new HttpError(401, "AUTH_INVALID_CREDENTIALS", "Email or password is invalid.");
  }
  setSessionCookie(response, createSessionToken(user.id));
  response.json({ data: { id: user.id, email: user.email, displayName: user.displayName } });
});

authRouter.post("/logout", (_request, response) => {
  clearSessionCookie(response);
  response.status(204).send();
});

authRouter.get("/session", async (_request, response) => {
  const userId = authStorage.getStore()?.userId;
  if (!userId) {
    throw new HttpError(401, "AUTH_REQUIRED", "Authentication is required.");
  }
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new HttpError(401, "AUTH_REQUIRED", "Authentication is required.");
  }
  response.json({ data: { id: user.id, email: user.email, displayName: user.displayName } });
});
