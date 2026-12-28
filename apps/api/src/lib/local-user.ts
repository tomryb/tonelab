import { config } from "../config.js";
import { authStorage } from "./auth-session.js";
import { prisma } from "./prisma.js";

const localUserEmail = "local@tonelab.dev";

export async function getLocalUser() {
  const authenticatedUserId = authStorage.getStore()?.userId;
  if (authenticatedUserId) {
    const user = await prisma.user.findUnique({ where: { id: authenticatedUserId } });
    if (!user) throw new Error("Authenticated ToneLab user was not found.");
    return user;
  }

  if (config.NODE_ENV === "production") {
    throw new Error("GearBook requires authenticated users in production.");
  }

  const user = await prisma.user.findUnique({
    where: { email: localUserEmail },
  });

  if (!user) {
    throw new Error("Local ToneLab user is missing. Run `npm run db:seed`.");
  }

  return user;
}
