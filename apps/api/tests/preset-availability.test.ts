import { describe, expect, it } from "vitest";
import { getPresetAvailability } from "../src/lib/preset-availability.js";

describe("getPresetAvailability", () => {
  it("counts matching model IDs and reports a complete preset", () => {
    expect(getPresetAvailability(["fuzz", "delay"], new Set(["fuzz", "delay", "reverb"]))).toEqual({
      availableDeviceCount: 2,
      isAvailable: true,
    });
  });

  it("reports a partial preset without guessing missing devices", () => {
    expect(getPresetAvailability(["fuzz", "delay"], new Set(["fuzz"]))).toEqual({
      availableDeviceCount: 1,
      isAvailable: false,
    });
  });
});
