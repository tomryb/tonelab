import { describe, expect, it } from "vitest";
import { moveItem } from "../src/lib/reorder";

describe("moveItem", () => {
  it("moves an item while preserving the rest of the list", () => {
    expect(moveItem(["a", "b", "c"], 0, 2)).toEqual(["b", "c", "a"]);
  });

  it("does not mutate the original list", () => {
    const original = ["a", "b", "c"];
    moveItem(original, 2, 0);

    expect(original).toEqual(["a", "b", "c"]);
  });

  it("returns an unchanged copy for an invalid move", () => {
    expect(moveItem(["a", "b"], 0, 5)).toEqual(["a", "b"]);
  });
});
