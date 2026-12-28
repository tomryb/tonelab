import { afterEach, describe, expect, it, vi } from "vitest";
import { config } from "../src/config.js";

describe("API configuration", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("loads local development configuration from the repository root", () => {
    expect(config.API_PORT).toBe(4000);
    expect(config.WEB_ORIGIN).toBe("http://localhost:3000");
    expect(config.DATABASE_URL).toContain("localhost:5432");
  });

  it("rejects the built-in development session secret in production", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SESSION_SECRET", "development-only-tonelab-session-secret");

    await expect(import("../src/config.js")).rejects.toThrow(/SESSION_SECRET/);
  });

  it("accepts a unique session secret in production", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SESSION_SECRET", "a-unique-production-secret-with-enough-length");

    const production = await import("../src/config.js");

    expect(production.config.NODE_ENV).toBe("production");
  });
});
