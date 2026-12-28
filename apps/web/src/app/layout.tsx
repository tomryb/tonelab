import "bootstrap/dist/css/bootstrap.min.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { I18nProvider } from "@/components/i18n-provider";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";
import { StoreProvider } from "@/components/store-provider";
import commonPl from "@/i18n/locales/pl/common.json";

// Runs before first paint so a stored light theme never flashes the dark default.
const themeInitScript = `(function(){try{var s=localStorage.getItem("tonelab-theme");var p=s==="dark"||s==="light"||s==="system"?s:"system";var t=p==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export const metadata: Metadata = {
  title: {
    default: commonPl.app.name,
    template: `%s | ${commonPl.app.name}`,
  },
  description: commonPl.app.tagline,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favico.svg",
    shortcut: ["/favicon-32.svg", "/favicon-48.svg"],
    apple: "/icon-192.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: commonPl.app.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <I18nProvider>
          <StoreProvider>
            <AppShell>{children}</AppShell>
            <ServiceWorkerRegistration />
          </StoreProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
