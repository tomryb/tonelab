"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export type ThemePreference = "system" | "dark" | "light";

export const themeStorageKey = "tonelab-theme";

function getStoredTheme(): ThemePreference {
  const stored = localStorage.getItem(themeStorageKey);
  return stored === "dark" || stored === "light" || stored === "system" ? stored : "system";
}

function resolveTheme(theme: ThemePreference): "dark" | "light" {
  if (theme === "system") {
    return typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return theme;
}

function applyTheme(theme: ThemePreference) {
  const resolved = resolveTheme(theme);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
}

export function ThemeSelector() {
  const { t } = useTranslation("settings");
  const [theme, setTheme] = useState<ThemePreference>("system");

  // Read only: the stored choice is already applied before first paint, so mounting must
  // never write it back (that would overwrite the user's preference with the default).
  useEffect(() => {
    setTheme(getStoredTheme());
  }, []);

  useEffect(() => {
    if (theme !== "system" || typeof window.matchMedia !== "function") {
      return;
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    if (typeof media.addEventListener !== "function") {
      return;
    }
    const followSystem = () => applyTheme("system");
    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, [theme]);

  const choose = (next: ThemePreference) => {
    setTheme(next);
    localStorage.setItem(themeStorageKey, next);
    applyTheme(next);
  };

  const Icon = theme === "light" ? SunMedium : MoonStar;

  return (
    <div className="theme-selector">
      <label htmlFor="interface-theme">{t("theme.label")}</label>
      <div className="theme-selector__control">
        <Icon size={19} aria-hidden="true" />
        <select
          id="interface-theme"
          value={theme}
          onChange={(event) => choose(event.target.value as ThemePreference)}
        >
          <option value="system">{t("theme.names.system")}</option>
          <option value="dark">{t("theme.names.dark")}</option>
          <option value="light">{t("theme.names.light")}</option>
        </select>
      </div>
    </div>
  );
}
