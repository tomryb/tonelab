import "bootstrap/dist/css/bootstrap.min.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { I18nProvider } from "@/components/i18n-provider";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";
import { StoreProvider } from "@/components/store-provider";
import { ThemeBootstrap } from "@/components/theme-bootstrap";
import commonPl from "@/i18n/locales/pl/common.json";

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
        <ThemeBootstrap />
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
