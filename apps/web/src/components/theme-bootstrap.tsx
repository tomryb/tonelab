"use client";

import { useEffect } from "react";

export function ThemeBootstrap() {
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tonelab-theme");
      const preference =
        stored === "dark" || stored === "light" || stored === "system" ? stored : "system";
      const theme =
        preference === "system"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : preference;
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch {
      document.documentElement.dataset.theme = "dark";
    }
  }, []);

  return null;
}
