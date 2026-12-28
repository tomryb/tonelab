import { describe, expect, it } from "vitest";
import { matchRecipeSteps } from "../src/lib/recipe-match.js";

const ownedGear = [
  {
    id: "gear-1",
    nickname: null,
    device: {
      name: "Vintage Overdrive",
      effectType: "Overdrive",
      brand: { name: "ToneLab Reference" },
    },
  },
];

describe("matchRecipeSteps", () => {
  it("matches effects case-insensitively and identifies missing gear", () => {
    const result = matchRecipeSteps(
      [{ effectType: "overdrive" }, { effectType: "Delay" }],
      ownedGear,
    );

    expect(result[0]).toMatchObject({
      available: true,
      matchingGear: { name: "ToneLab Reference Vintage Overdrive" },
    });
    expect(result[1]).toMatchObject({
      available: false,
      matchingGear: null,
    });
  });

  it("uses an owned alternative without claiming the primary effect is available", () => {
    const result = matchRecipeSteps(
      [{ effectType: "Fuzz", alternatives: ["Overdrive"] }],
      ownedGear,
    );

    expect(result[0]).toMatchObject({
      available: true,
      matchedEffectType: "Overdrive",
    });
  });
});
