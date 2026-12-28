"use client";

import { useEffect, useState } from "react";
import { getOfflineMutationCount } from "@/lib/offline-mutations";

export function OfflineStatus() {
  const [online, setOnline] = useState(true);
  const [queued, setQueued] = useState(0);

  useEffect(() => {
    const update = async () => {
      setOnline(navigator.onLine);
      setQueued(await getOfflineMutationCount());
    };
    void update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    navigator.serviceWorker?.addEventListener("message", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      navigator.serviceWorker?.removeEventListener("message", update);
    };
  }, []);

  return (
    <section className="panel offline-status" aria-live="polite">
      <p className="eyebrow">Tryb offline</p>
      <h2>{online ? "Połączono" : "Praca offline"}</h2>
      <p>
        {queued > 0 ? `${queued} zmian oczekuje na synchronizację.` : "Brak oczekujących zmian."}
      </p>
    </section>
  );
}
