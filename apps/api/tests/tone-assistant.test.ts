import { describe, expect, it } from "vitest";
import { extractToneIntent, rankToneRecipes } from "../src/lib/tone-assistant.js";

const recipes = [
  {
    id: "ambient",
    name: "Midnight Clean",
    goal: "clean atmospheric ambient",
    genre: "Ambient",
    character: "Atmospheric",
    description: null,
    steps: [{ effectType: "Delay", explanation: "Add space.", alternatives: [] }],
  },
  {
    id: "fuzz",
    name: "Psychedelic Fuzz",
    goal: "textured psychedelic fuzz",
    genre: "Psychedelic",
    character: "Fuzzy",
    description: null,
    steps: [{ effectType: "Fuzz", explanation: "Add texture.", alternatives: [] }],
  },
];

describe("tone assistant", () => {
  it("extracts Polish intent", () => {
    expect(extractToneIntent("Chcę ciepłe bluesowe brzmienie")).toMatchObject({
      language: "pl",
      traits: ["warm"],
    });
  });

  it("ranks matching recipes and reports missing gear", () => {
    const recommendations = rankToneRecipes("I need a spacious clean ambient sound", recipes, []);
    expect(recommendations[0]?.recipe.id).toBe("ambient");
    expect(recommendations[0]?.missingGear).toEqual(["Delay"]);
  });

  it("uses prior feedback only as a light ranking signal", () => {
    const recommendations = rankToneRecipes(
      "neutral request",
      recipes,
      [],
      [
        { recipeId: "fuzz", rating: 5, useful: true },
        { recipeId: "ambient", rating: 1, useful: false },
      ],
    );

    expect(recommendations[0]?.recipe.id).toBe("fuzz");
    expect(recommendations[0]?.score).toBeLessThan(2);
  });
});
