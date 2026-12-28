"use client";

import {
  checkPowerCompatibility,
  type PowerCheck,
  type PowerOutput,
  type PowerRequirement,
} from "@tonelab/shared/power";
import { AlertTriangle, CheckCircle2, CircleHelp, Wrench } from "lucide-react";
import { useTranslation } from "react-i18next";

interface PowerStatusProps {
  requirement: PowerRequirement;
  output: PowerOutput;
}

const icons = {
  compatible: CheckCircle2,
  incompatible: AlertTriangle,
  "insufficient-data": CircleHelp,
  "verify-manually": Wrench,
} as const;

export function PowerStatus({ requirement, output }: Readonly<PowerStatusProps>) {
  const { t } = useTranslation("power");
  const check: PowerCheck = checkPowerCompatibility(requirement, output);
  const Icon = icons[check.status];

  return (
    <div className={`power-status power-status--${check.status}`}>
      <strong>
        <Icon size={16} aria-hidden="true" />
        {t(`status.${check.status}.title`)}
      </strong>
      <p>{t(`status.${check.status}.message`)}</p>
    </div>
  );
}
