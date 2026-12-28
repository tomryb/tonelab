import { describe, expect, it } from "vitest";
import { publicAuthor } from "../src/routes/community.js";

describe("publicAuthor", () => {
  it("uses a public profile without exposing account fields", () => {
    expect(
      publicAuthor({
        displayName: "Account name",
        profile: {
          displayName: "Stage name",
          bio: "Blues guitarist",
          location: "Warsaw",
          isPublic: true,
        },
      }),
    ).toEqual({
      displayName: "Stage name",
      bio: "Blues guitarist",
      location: "Warsaw",
    });
  });

  it("hides private profile details", () => {
    expect(
      publicAuthor({
        displayName: "Account name",
        profile: {
          displayName: "Private profile",
          bio: "Hidden",
          location: "Hidden",
          isPublic: false,
        },
      }),
    ).toEqual({
      displayName: "Private profile",
      bio: null,
      location: null,
    });
  });
});
