import { describe, expect, it } from "vitest";
import { createSessionToken, readSessionToken } from "../src/lib/auth-session.js";

describe("auth session tokens", () => {
  it("creates and reads a signed session token", () => {
    const token = createSessionToken("user-123");
    expect(readSessionToken(token)).toBe("user-123");
  });

  it("rejects a modified session token", () => {
    const token = createSessionToken("user-123");
    expect(readSessionToken(`${token}-tampered`)).toBeNull();
  });

  it("rejects a missing session token", () => {
    expect(readSessionToken(undefined)).toBeNull();
  });
});
