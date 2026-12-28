"use client";

import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { languageStorageKey, supportedLanguages } from "@/i18n/config";

export function LanguageSelector() {
  const { i18n, t } = useTranslation("settings");
  const currentLanguage = supportedLanguages.includes(
    i18n.resolvedLanguage as (typeof supportedLanguages)[number],
  )
    ? i18n.resolvedLanguage
    : "pl";

  const changeLanguage = async (language: string) => {
    localStorage.setItem(languageStorageKey, language);
    document.documentElement.lang = language;
    await i18n.changeLanguage(language);
  };

  return (
    <div className="language-selector">
      <label htmlFor="interface-language">{t("language.label")}</label>
      <div className="language-selector__control">
        <Languages size={19} aria-hidden="true" />
        <select
          id="interface-language"
          value={currentLanguage}
          onChange={(event) => void changeLanguage(event.target.value)}
        >
          {supportedLanguages.map((language) => (
            <option value={language} key={language}>
              {t(`language.names.${language}`)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
