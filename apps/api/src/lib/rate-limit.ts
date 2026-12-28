import type { NextFunction, Request, Response } from "express";
import { HttpError } from "./http-error.js";

interface RateLimitOptions {
  windowMs: number;
  max: number;
  now?: () => number;
}

export function createRateLimiter({ windowMs, max, now = Date.now }: RateLimitOptions) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (request: Request, _response: Response, next: NextFunction) => {
    const currentTime = now();
    const key = request.ip ?? "unknown";
    const entry = hits.get(key);

    if (!entry || entry.resetAt <= currentTime) {
      hits.set(key, { count: 1, resetAt: currentTime + windowMs });
    } else {
      entry.count += 1;
      if (entry.count > max) {
        next(new HttpError(429, "RATE_LIMITED", "Too many attempts. Try again later."));
        return;
      }
    }

    // Keep memory bounded by dropping expired entries opportunistically.
    if (hits.size > 10_000) {
      for (const [storedKey, stored] of hits) {
        if (stored.resetAt <= currentTime) hits.delete(storedKey);
      }
    }

    next();
  };
}
