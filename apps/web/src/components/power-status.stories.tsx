import type { Meta, StoryObj } from "@storybook/react-vite";
import { PowerStatus } from "./power-status";

const meta = {
  title: "ToneLab/Power/PowerStatus",
  component: PowerStatus,
  parameters: {
    a11y: { test: "error" },
  },
} satisfies Meta<typeof PowerStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compatible: Story = {
  args: {
    requirement: {
      voltage: 9,
      currentMilliAmps: 25,
      currentType: "DC",
      polarity: "center-negative",
    },
    output: {
      voltage: 9,
      maxMilliAmps: 500,
      currentType: "DC",
      polarity: "center-negative",
      isolated: true,
    },
  },
};

export const InsufficientData: Story = {
  args: {
    requirement: {
      voltage: null,
      currentMilliAmps: null,
      currentType: null,
      polarity: null,
    },
    output: {
      voltage: 9,
      maxMilliAmps: 500,
      currentType: "DC",
      polarity: "center-negative",
      isolated: true,
    },
  },
};

export const Incompatible: Story = {
  args: {
    requirement: {
      voltage: 18,
      currentMilliAmps: 250,
      currentType: "DC",
      polarity: "center-negative",
    },
    output: {
      voltage: 9,
      maxMilliAmps: 100,
      currentType: "DC",
      polarity: "center-negative",
      isolated: true,
    },
  },
};
