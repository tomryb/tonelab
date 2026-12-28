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

export const authRouter = Router();

const credentialsSchema = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8).max(128),
  displayName: z.string().trim().min(2).max(100).optional(),
});

authRouter.post("/signup", async (request, response) => {
  const input = parseRequest(credentialsSchema, request.body);
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    throw new HttpError(409, "AUTH_EMAIL_EXISTS", "An account with this email already exists.");
  }
  const user = await prisma.user.create({
    data: {
      email: input.email,
      displayName: input.displayName ?? input.email.split("@")[0] ?? "ToneLab user",
      passwordHash: await bcrypt.hash(input.password, 12),
    },
  });
  setSessionCookie(response, createSessionToken(user.id));
  response
    .status(201)
    .json({ data: { id: user.id, email: user.email, displayName: user.displayName } });
});

authRouter.post("/login", async (request, response) => {
  const input = parseRequest(credentialsSchema, request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user?.passwordHash || !(await bcrypt.compare(input.password, user.passwordHash))) {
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
