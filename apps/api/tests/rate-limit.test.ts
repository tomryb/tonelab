import type { Request, Response } from "express";
import { describe, expect, it } from "vitest";
import { HttpError } from "../src/lib/http-error.js";
import { createRateLimiter } from "../src/lib/rate-limit.js";

// Returns what the middleware passed to next(): undefined when allowed, an HttpError when blocked.
function attempt(limiter: ReturnType<typeof createRateLimiter>, ip = "10.0.0.1"): unknown {
  let result: unknown = "next-not-called";
  limiter({ ip } as Request, {} as Response, (error?: unknown) => {
    result = error;
  });
  return result;
}

describe("rate limiter", () => {
  it("blocks requests above the limit within the window", () => {
    const limiter = createRateLimiter({ windowMs: 1000, max: 2, now: () => 0 });

    expect(attempt(limiter)).toBeUndefined();
    expect(attempt(limiter)).toBeUndefined();
    const blocked = attempt(limiter);

    expect(blocked).toBeInstanceOf(HttpError);
    expect((blocked as HttpError).status).toBe(429);
  });

  it("tracks clients separately and resets after the window", () => {
    let time = 0;
    const limiter = createRateLimiter({ windowMs: 1000, max: 1, now: () => time });

    attempt(limiter, "10.0.0.1");
    expect(attempt(limiter, "10.0.0.2")).toBeUndefined();
    expect(attempt(limiter, "10.0.0.1")).toBeInstanceOf(HttpError);

    time = 1001;
    expect(attempt(limiter, "10.0.0.1")).toBeUndefined();
  });
});
