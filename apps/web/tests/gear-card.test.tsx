import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { GearCard } from "../src/components/gear-card";
import type { GearDevice } from "../src/store/api";

const device: GearDevice = {
  id: "gear-1",
  name: "Vintage Overdrive",
  slug: "vintage-overdrive",
  effectType: "Overdrive",
  description: "Test device",
  imageUrl: null,
  verificationStatus: "UNVERIFIED",
  brand: { id: "brand-1", name: "ToneLab Reference" },
  category: { id: "category-1", name: "Stompbox", slug: "stompbox" },
  powerRequirement: {
    voltage: "9",
    currentMilliAmps: 25,
    currentType: "DC",
    polarity: "CENTER_NEGATIVE",
    connector: "2.1 mm",
  },
};

describe("GearCard", () => {
  it("shows model data and starts the add-to-collection flow", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<GearCard device={device} onAdd={onAdd} />);

    expect(screen.getByRole("heading", { name: "Vintage Overdrive" })).toBeInTheDocument();
    expect(screen.getByText("9 V")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /dodaj do kolekcji/i }));

    expect(onAdd).toHaveBeenCalledWith(device);
  });

  it("has no detectable WCAG violations", async () => {
    const { container } = render(<GearCard device={device} onAdd={() => undefined} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
