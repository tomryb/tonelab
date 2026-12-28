import { AsyncLocalStorage } from "node:async_hooks";
import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { config } from "../config.js";

interface AuthContext {
  userId: string | null;
}

export const authStorage = new AsyncLocalStorage<AuthContext>();
export const sessionCookieName = "tonelab_session";

function sign(value: string) {
  return createHmac("sha256", config.SESSION_SECRET).update(value).digest("base64url");
}

export function createSessionToken(userId: string) {
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = `${userId}.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [userId, expiresText, signature] = parts;
  if (!userId || !expiresText || !signature) return null;
  const payload = `${userId}.${expiresText}`;
  const expected = sign(payload);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return null;
  }
  if (Number(expiresText) <= Date.now()) return null;
  return userId;
}

export function authContextMiddleware(request: Request, _response: Response, next: NextFunction) {
  const cookie = request.headers.cookie ?? "";
  const token = cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${sessionCookieName}=`))
    ?.slice(sessionCookieName.length + 1);
  authStorage.run({ userId: readSessionToken(token) }, () => next());
}

export function setSessionCookie(response: Response, token: string) {
  response.setHeader(
    "Set-Cookie",
    `${sessionCookieName}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}${config.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
}

export function clearSessionCookie(response: Response) {
  response.setHeader(
    "Set-Cookie",
    `${sessionCookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${config.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
}
