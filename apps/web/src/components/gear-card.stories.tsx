import type { Meta, StoryObj } from "@storybook/react-vite";
import type { GearDevice } from "@/store/api";
import { GearCard } from "./gear-card";

const device: GearDevice = {
  id: "gear-1",
  name: "Vintage Overdrive",
  slug: "vintage-overdrive",
  effectType: "Overdrive",
  description: "Warm, responsive overdrive for dynamic blues and rock.",
  imageUrl: null,
  verificationStatus: "VERIFIED",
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

const meta = {
  title: "ToneLab/Gear/GearCard",
  component: GearCard,
  args: {
    device,
    onAdd: () => undefined,
  },
  parameters: {
    a11y: { test: "error" },
  },
} satisfies Meta<typeof GearCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Verified: Story = {};

export const Added: Story = {
  args: {
    added: true,
  },
};
