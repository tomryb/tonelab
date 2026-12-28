import { describe, expect, it } from "vitest";
import { config } from "../src/config.js";

describe("API configuration", () => {
  it("loads local development configuration from the repository root", () => {
    expect(config.API_PORT).toBe(4000);
    expect(config.WEB_ORIGIN).toBe("http://localhost:3000");
    expect(config.DATABASE_URL).toContain("localhost:5432");
  });
});
