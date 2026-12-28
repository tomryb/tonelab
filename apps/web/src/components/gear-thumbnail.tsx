import Image from "next/image";

interface GearThumbnailProps {
  name: string;
  effectType?: string | null;
  imageUrl?: string | null;
}

const toneColors = {
  purple: "#a855f7",
  cyan: "#06b6d4",
  green: "#10b981",
  blue: "#6366f1",
} as const;

export function GearThumbnail({ name, effectType, imageUrl }: Readonly<GearThumbnailProps>) {
  if (imageUrl) {
    return (
      <Image
        className="gear-thumbnail__image"
        src={imageUrl}
        alt={name}
        width={160}
        height={100}
        unoptimized
      />
    );
  }

  const normalizedEffect = (effectType ?? "").toLowerCase();
  const tone =
    normalizedEffect.includes("fuzz") || normalizedEffect.includes("distortion")
      ? "purple"
      : normalizedEffect.includes("delay") || normalizedEffect.includes("reverb")
        ? "cyan"
        : normalizedEffect.includes("power")
          ? "green"
          : "blue";
  const glow = toneColors[tone];

  return (
    <svg
      className={`gear-thumbnail gear-thumbnail--${tone}`}
      viewBox="0 0 160 100"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="18" y="12" width="124" height="76" rx="12" fill={glow} opacity=".2" />
      <rect x="34" y="22" width="92" height="56" rx="8" fill="#1e293b" stroke="#64748b" />
      <circle cx="55" cy="50" r="9" fill="#f8fafc" />
      <circle cx="105" cy="50" r="9" fill="#f8fafc" />
      <circle cx="55" cy="50" r="4" fill="#0f172a" />
      <circle cx="105" cy="50" r="4" fill="#0f172a" />
      <rect x="76" y="29" width="8" height="42" rx="4" fill="#a855f7" />
    </svg>
  );
}
