import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../src/app.js";

describe("ToneLab API", () => {
  it("returns its health status", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: "ok",
      service: "tonelab-api",
    });
    expect(response.body.timestamp).toEqual(expect.any(String));
  });

  it("returns a structured error for unknown routes", async () => {
    const response = await request(app).get("/api/missing");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "The requested resource was not found.",
      },
    });
  });
});
