import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { PowerStatus } from "../src/components/power-status";

describe("PowerStatus", () => {
  it("states when manufacturer data is missing", () => {
    render(
      <PowerStatus
        requirement={{
          voltage: 9,
          currentMilliAmps: null,
          currentType: "DC",
          polarity: "center-negative",
        }}
        output={{
          voltage: 9,
          maxMilliAmps: 500,
          currentType: "DC",
          polarity: "center-negative",
          isolated: true,
        }}
      />,
    );

    expect(screen.getByText("Brak wystarczających danych")).toBeInTheDocument();
    expect(screen.getByText(/nie zgaduje wartości/i)).toBeInTheDocument();
  });

  it("has no detectable WCAG violations", async () => {
    const { container } = render(
      <PowerStatus
        requirement={{
          voltage: null,
          currentMilliAmps: null,
          currentType: null,
          polarity: null,
        }}
        output={{
          voltage: 9,
          maxMilliAmps: 500,
          currentType: "DC",
          polarity: "center-negative",
          isolated: true,
        }}
      />,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
