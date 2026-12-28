import Image from "next/image";

interface GearThumbnailProps {
  name: string;
  effectType?: string | null;
  imageUrl?: string | null;
}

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

  return (
    <svg
      className={`gear-thumbnail gear-thumbnail--${tone}`}
      viewBox="0 0 160 100"
      role="img"
      aria-label={name}
    >
      <defs>
        <linearGradient id={`gear-${tone}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <rect x="18" y="12" width="124" height="76" rx="12" fill="url(#gear-${tone})" opacity=".18" />
      <rect x="34" y="22" width="92" height="56" rx="8" fill="#1e293b" stroke="#64748b" />
      <circle cx="55" cy="50" r="9" fill="#f8fafc" />
      <circle cx="105" cy="50" r="9" fill="#f8fafc" />
      <circle cx="55" cy="50" r="4" fill="#0f172a" />
      <circle cx="105" cy="50" r="4" fill="#0f172a" />
      <rect x="76" y="29" width="8" height="42" rx="4" fill="#a855f7" />
    </svg>
  );
}
