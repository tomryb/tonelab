"use client";

import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import commonEn from "./locales/en/common.json";
import communityEn from "./locales/en/community.json";
import gearEn from "./locales/en/gear.json";
import pedalboardEn from "./locales/en/pedalboard.json";
import powerEn from "./locales/en/power.json";
import presetsEn from "./locales/en/presets.json";
import recipesEn from "./locales/en/recipes.json";
import settingsEn from "./locales/en/settings.json";
import commonPl from "./locales/pl/common.json";
import communityPl from "./locales/pl/community.json";
import gearPl from "./locales/pl/gear.json";
import pedalboardPl from "./locales/pl/pedalboard.json";
import powerPl from "./locales/pl/power.json";
import presetsPl from "./locales/pl/presets.json";
import recipesPl from "./locales/pl/recipes.json";
import settingsPl from "./locales/pl/settings.json";

export const supportedLanguages = ["pl", "en"] as const;
export const namespaces = [
  "common",
  "community",
  "gear",
  "pedalboard",
  "power",
  "presets",
  "recipes",
  "settings",
] as const;
export const languageStorageKey = "tonelab-language";

const resources = {
  pl: {
    common: commonPl,
    community: communityPl,
    gear: gearPl,
    pedalboard: pedalboardPl,
    power: powerPl,
    presets: presetsPl,
    recipes: recipesPl,
    settings: settingsPl,
  },
  en: {
    common: commonEn,
    community: communityEn,
    gear: gearEn,
    pedalboard: pedalboardEn,
    power: powerEn,
    presets: presetsEn,
    recipes: recipesEn,
    settings: settingsEn,
  },
} as const;

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "pl",
    supportedLngs: supportedLanguages,
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    defaultNS: "common",
    ns: namespaces,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "htmlTag"],
      caches: ["localStorage"],
      lookupLocalStorage: languageStorageKey,
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
