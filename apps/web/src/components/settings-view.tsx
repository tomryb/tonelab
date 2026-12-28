"use client";

import { useTranslation } from "react-i18next";
import { AuthSession } from "./auth-session";
import { CommunityProfileSettings } from "./community-profile-settings";
import { LanguageSelector } from "./language-selector";
import { OfflineStatus } from "./offline-status";
import { ThemeSelector } from "./theme-selector";

export function SettingsView() {
  const { t } = useTranslation(["settings", "common"]);

  return (
    <div className="settings-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{t("common:app.name")}</p>
          <h1>{t("title")}</h1>
          <p>{t("description")}</p>
        </div>
      </section>
      <AuthSession />
      <OfflineStatus />
      <section className="panel settings-panel" aria-labelledby="language-settings-title">
        <div>
          <h2 id="language-settings-title">{t("language.title")}</h2>
          <p>{t("language.description")}</p>
        </div>
        <LanguageSelector />
      </section>
      <section className="panel settings-panel" aria-labelledby="theme-settings-title">
        <div>
          <h2 id="theme-settings-title">{t("theme.title")}</h2>
          <p>{t("theme.description")}</p>
        </div>
        <ThemeSelector />
      </section>
      <CommunityProfileSettings />
    </div>
  );
}
