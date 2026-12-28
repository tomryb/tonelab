import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckCircle2, Settings2 } from "lucide-react";
import type { Preset } from "@/store/api";

const preset: Preset = {
  id: "preset-1",
  name: "Midnight Edge",
  description: "Defined overdrive with a touch of ambient delay.",
  genre: "Blues rock",
  character: "Warm",
  isPublic: true,
  isAvailable: true,
  availableDeviceCount: 2,
  authorName: "ToneLab Editorial",
  userId: null,
  devices: [
    {
      id: "preset-device-1",
      gearDevice: {
        id: "gear-1",
        name: "Vintage Overdrive",
        slug: "vintage-overdrive",
        effectType: "Overdrive",
        description: "Warm, responsive overdrive.",
        imageUrl: null,
        verificationStatus: "VERIFIED",
        brand: { id: "brand-1", name: "ToneLab Reference" },
        category: { id: "category-1", name: "Stompbox", slug: "stompbox" },
        powerRequirement: null,
        controls: [],
      },
      controlValues: [
        { id: "value-1", controlName: "Gain", value: "6" },
        { id: "value-2", controlName: "Tone", value: "4" },
      ],
    },
  ],
};

function PresetCardPreview({ item }: Readonly<{ item: Preset }>) {
  return (
    <article className="panel preset-card" style={{ maxWidth: "28rem" }}>
      <div className="preset-card__header">
        <span className="module-icon module-icon--amber">
          <Settings2 size={19} aria-hidden="true" />
        </span>
        <div>
          <p>{item.authorName}</p>
          <h2>{item.name}</h2>
        </div>
      </div>
      <p className="muted-copy">{item.description}</p>
      {item.devices.map((device) => (
        <section className="preset-device" key={device.id}>
          <strong>
            {device.gearDevice.brand.name} {device.gearDevice.name}
          </strong>
          <div className="preset-values">
            {device.controlValues.map((control) => (
              <span key={control.id}>
                {control.controlName}: {control.value}
              </span>
            ))}
          </div>
        </section>
      ))}
      <div className="preset-availability preset-availability--available">
        <CheckCircle2 size={15} aria-hidden="true" />
        Available
      </div>
    </article>
  );
}

const meta = {
  title: "ToneLab/Presets/PresetCard",
  component: PresetCardPreview,
  args: { item: preset },
  parameters: { a11y: { test: "error" } },
} satisfies Meta<typeof PresetCardPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Available: Story = {};
