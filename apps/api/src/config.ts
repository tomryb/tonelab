import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";
import { z } from "zod";

loadEnv({
  path: fileURLToPath(new URL("../../../.env", import.meta.url)),
  quiet: true,
});

const developmentSessionSecret = "development-only-tonelab-session-secret";

const environmentSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    API_PORT: z.coerce.number().int().positive().default(4000),
    WEB_ORIGIN: z.url().default("http://localhost:3000"),
    SESSION_SECRET: z.string().min(32).default(developmentSessionSecret),
    DATABASE_URL: z.string().optional(),
  })
  .refine(
    (environment) =>
      environment.NODE_ENV !== "production" ||
      environment.SESSION_SECRET !== developmentSessionSecret,
    {
      path: ["SESSION_SECRET"],
      message: "SESSION_SECRET must be set to a unique secret in production.",
    },
  );

export const config = environmentSchema.parse(process.env);
