import { config } from "../config.js";
import { authStorage } from "./auth-session.js";
import { HttpError } from "./http-error.js";
import { prisma } from "./prisma.js";

const localUserEmail = "local@tonelab.dev";

export async function getLocalUser() {
  const authenticatedUserId = authStorage.getStore()?.userId;
  if (authenticatedUserId) {
    const user = await prisma.user.findUnique({ where: { id: authenticatedUserId } });
    if (!user) throw new HttpError(401, "AUTH_REQUIRED", "Authentication is required.");
    return user;
  }

  if (config.NODE_ENV === "production") {
    throw new HttpError(401, "AUTH_REQUIRED", "Authentication is required.");
  }

  const user = await prisma.user.findUnique({
    where: { email: localUserEmail },
  });

  if (!user) {
    throw new Error("Local ToneLab user is missing. Run `npm run db:seed`.");
  }

  return user;
}
