"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, CircleHelp, Plus, ShieldCheck, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { GearDevice } from "@/store/api";
import { GearThumbnail } from "./gear-thumbnail";

interface GearCardProps {
  device: GearDevice;
  onAdd: (device: GearDevice) => void;
  added?: boolean;
}

export function GearCard({ device, onAdd, added = false }: Readonly<GearCardProps>) {
  const { t } = useTranslation(["gear", "common"]);
  const verificationIcon = device.verificationStatus === "VERIFIED" ? ShieldCheck : CircleHelp;
  const VerificationIcon = verificationIcon;
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="gear-card"
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
    >
      <div className="gear-card__visual">
        <GearThumbnail
          name={device.name}
          effectType={device.effectType}
          imageUrl={device.imageUrl}
        />
        <span
          className={`verification-badge verification-badge--${device.verificationStatus.toLowerCase()}`}
        >
          <VerificationIcon size={14} aria-hidden="true" />
          {t(`verification.${device.verificationStatus.toLowerCase()}`)}
        </span>
      </div>
      <div className="gear-card__body">
        <p className="gear-card__brand">{device.brand.name}</p>
        <h2>{device.name}</h2>
        <p className="gear-card__description">{device.description ?? t("descriptionMissing")}</p>
        <div className="gear-card__meta">
          <span>{device.effectType ?? device.category.name}</span>
          {device.powerRequirement?.voltage && (
            <span>
              <Zap size={14} aria-hidden="true" />
              {device.powerRequirement.voltage} V
            </span>
          )}
        </div>
        <button
          className="button button--primary gear-card__action"
          type="button"
          onClick={() => onAdd(device)}
          disabled={added}
        >
          {added ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
          {added ? t("added") : t("addToCollection")}
        </button>
      </div>
    </motion.article>
  );
}
