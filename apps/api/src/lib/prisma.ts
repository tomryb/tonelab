import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "../config.js";
import { PrismaClient } from "../generated/prisma/client.js";

if (!config.DATABASE_URL && config.NODE_ENV !== "test") {
  throw new Error("DATABASE_URL is required.");
}

export const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString:
      config.DATABASE_URL ?? "postgresql://test:test@localhost:5432/tonelab_test?schema=public",
  }),
});
