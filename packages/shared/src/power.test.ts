import { describe, expect, it } from "vitest";
import { checkPowerCompatibility, type PowerOutput, type PowerRequirement } from "./power.js";

const requirement: PowerRequirement = {
  voltage: 9,
  currentMilliAmps: 250,
  currentType: "DC",
  polarity: "center-negative",
};

const output: PowerOutput = {
  voltage: 9,
  maxMilliAmps: 500,
  currentType: "DC",
  polarity: "center-negative",
  isolated: true,
};

describe("checkPowerCompatibility", () => {
  it("confirms matching electrical values on an isolated output", () => {
    expect(checkPowerCompatibility(requirement, output).status).toBe("compatible");
  });

  it("rejects a voltage or current mismatch", () => {
    const result = checkPowerCompatibility(requirement, {
      ...output,
      voltage: 12,
      maxMilliAmps: 100,
    });

    expect(result.status).toBe("incompatible");
    expect(result.messages).toHaveLength(2);
  });

  it("does not guess when requirement data is missing", () => {
    const result = checkPowerCompatibility({ ...requirement, polarity: null }, output);

    expect(result.status).toBe("insufficient-data");
  });

  it("requires manual verification for non-isolated outputs", () => {
    const result = checkPowerCompatibility(requirement, { ...output, isolated: false });

    expect(result.status).toBe("verify-manually");
  });
});
