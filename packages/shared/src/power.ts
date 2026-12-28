export type PowerCheckStatus =
  | "compatible"
  | "incompatible"
  | "insufficient-data"
  | "verify-manually";

export interface PowerRequirement {
  voltage: number | null;
  currentMilliAmps: number | null;
  currentType: "AC" | "DC" | null;
  polarity: "center-negative" | "center-positive" | null;
}

export interface PowerOutput {
  voltage: number;
  maxMilliAmps: number;
  currentType: "AC" | "DC";
  polarity: "center-negative" | "center-positive" | null;
  isolated: boolean;
}

export interface PowerCheck {
  status: PowerCheckStatus;
  messages: string[];
}

export function checkPowerCompatibility(
  requirement: PowerRequirement,
  output: PowerOutput,
): PowerCheck {
  const messages: string[] = [];

  if (
    requirement.voltage === null ||
    requirement.currentMilliAmps === null ||
    requirement.currentType === null ||
    requirement.polarity === null
  ) {
    return {
      status: "insufficient-data",
      messages: ["Device power requirements are incomplete. Confirm them with the manufacturer."],
    };
  }

  if (requirement.voltage !== output.voltage) {
    messages.push(
      `Voltage mismatch: device needs ${requirement.voltage} V, output provides ${output.voltage} V.`,
    );
  }

  if (requirement.currentType !== output.currentType) {
    messages.push(`Current type mismatch: device needs ${requirement.currentType}.`);
  }

  if (requirement.polarity !== output.polarity) {
    messages.push(`Polarity mismatch: device needs ${requirement.polarity}.`);
  }

  if (requirement.currentMilliAmps > output.maxMilliAmps) {
    messages.push(
      `Insufficient current: device needs ${requirement.currentMilliAmps} mA, output provides ${output.maxMilliAmps} mA.`,
    );
  }

  if (messages.length > 0) {
    return { status: "incompatible", messages };
  }

  if (!output.isolated) {
    return {
      status: "verify-manually",
      messages: [
        "Electrical values match, but this output is not isolated. Verify daisy-chain safety.",
      ],
    };
  }

  return {
    status: "compatible",
    messages: ["Electrical requirements match the selected isolated output."],
  };
}
