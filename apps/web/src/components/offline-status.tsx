"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { getOfflineMutationCount, requestOfflineSync } from "@/lib/offline-mutations";
import { api } from "@/store/api";

export function OfflineStatus() {
  const { t } = useTranslation("settings");
  const dispatch = useDispatch();
  const [online, setOnline] = useState(true);
  const [queued, setQueued] = useState(0);

  useEffect(() => {
    const refresh = async () => {
      setOnline(navigator.onLine);
      try {
        setQueued(await getOfflineMutationCount());
      } catch {
        // IndexedDB can be unavailable (for example in private browsing); report an empty queue.
        setQueued(0);
      }
    };
    const handleOnline = () => {
      void requestOfflineSync().catch(() => undefined);
      void refresh();
    };
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "OFFLINE_MUTATIONS_SYNCED") {
        dispatch(api.util.invalidateTags(Object.values(syncedTags)));
        void refresh();
      }
    };

    void refresh();
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", refresh);
    navigator.serviceWorker?.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", refresh);
      navigator.serviceWorker?.removeEventListener("message", handleMessage);
    };
  }, [dispatch]);

  return (
    <section className="panel offline-status" aria-live="polite">
      <p className="eyebrow">{t("offline.eyebrow")}</p>
      <h2>{online ? t("offline.online") : t("offline.offline")}</h2>
      <p>{queued > 0 ? t("offline.queued", { count: queued }) : t("offline.empty")}</p>
    </section>
  );
}

const syncedTags = {
  gear: "Gear",
  userGear: "UserGear",
  pedalboards: "Pedalboards",
  power: "Power",
  recipes: "ToneRecipes",
  presets: "Presets",
  community: "Community",
} as const;
