import { describe, expect, it } from "vitest";
import { z } from "zod";
import { HttpError } from "../src/lib/http-error.js";
import { parseRequest } from "../src/lib/parse-request.js";

describe("parseRequest", () => {
  it("returns validated and normalized data", () => {
    const schema = z.object({
      page: z.coerce.number().int().positive().default(1),
    });

    expect(parseRequest(schema, { page: "2" })).toEqual({ page: 2 });
  });

  it("surfaces validation errors as a structured HTTP error", () => {
    const schema = z.object({ deviceId: z.string().min(1) });

    try {
      parseRequest(schema, {});
      expect.unreachable("Expected request validation to fail.");
    } catch (error) {
      expect(error).toBeInstanceOf(HttpError);
      expect(error).toMatchObject({
        status: 400,
        code: "VALIDATION_ERROR",
      });
    }
  });
});
