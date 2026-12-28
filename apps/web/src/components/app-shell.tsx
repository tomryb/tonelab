"use client";

import {
  AudioWaveform,
  Bell,
  BookOpen,
  ChevronRight,
  Guitar,
  Home,
  Library,
  Menu,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const navigation = [
  { href: "/", labelKey: "navigation.dashboard", icon: Home },
  { href: "/gear", labelKey: "navigation.gearDatabase", icon: BookOpen },
  { href: "/my-gear", labelKey: "navigation.myGear", icon: Guitar },
  { href: "/pedalboards", labelKey: "navigation.pedalboards", icon: SlidersHorizontal },
  { href: "/tone-recipes", labelKey: "navigation.toneRecipes", icon: Sparkles },
  { href: "/presets", labelKey: "navigation.presets", icon: Library },
  { href: "/power", labelKey: "navigation.powerManager", icon: Zap },
  { href: "/community", labelKey: "navigation.community", icon: Users },
];

export function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const sidebar = sidebarRef.current;
    const firstFocusable = sidebar?.querySelector<HTMLElement>(
      "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled])",
    );
    firstFocusable?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        openButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !sidebar) {
        return;
      }

      const focusable = Array.from(
        sidebar.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled])",
        ),
      );
      if (focusable.length === 0) {
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    openButtonRef.current?.focus();
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t("accessibility.skipToContent")}
      </a>
      <aside
        ref={sidebarRef}
        className={`sidebar ${menuOpen ? "sidebar--open" : ""}`}
        aria-label={t("navigation.primary")}
      >
        <div className="sidebar__brand">
          <span className="brand-mark" aria-hidden="true">
            <AudioWaveform size={24} />
          </span>
          <span>{t("app.name")}</span>
          <button
            className="icon-button sidebar__close d-lg-none"
            type="button"
            aria-label={t("navigation.close")}
            onClick={closeMenu}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="sidebar__navigation">
          {navigation.map(({ href, labelKey, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                className={`navigation-link ${active ? "navigation-link--active" : ""}`}
                href={href}
                key={labelKey}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  if (menuOpen) closeMenu();
                }}
              >
                <Icon size={19} aria-hidden="true" />
                <span>{t(labelKey)}</span>
                {active && <ChevronRight className="navigation-link__arrow" size={16} />}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          <Link
            className={`navigation-link ${pathname === "/settings" ? "navigation-link--active" : ""}`}
            href="/settings"
            aria-current={pathname === "/settings" ? "page" : undefined}
          >
            <Settings size={19} aria-hidden="true" />
            <span>{t("navigation.settings")}</span>
          </Link>
          <div className="profile">
            <span className="profile__avatar" aria-hidden="true">
              TL
            </span>
            <span>
              <strong>{t("profile.name")}</strong>
              <small>{t("profile.workspace")}</small>
            </span>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label={t("navigation.close")}
          onClick={closeMenu}
        />
      )}

      <div className="app-main">
        <header className="topbar">
          <button
            ref={openButtonRef}
            className="icon-button d-lg-none"
            type="button"
            aria-label={t("navigation.open")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>
          <label className="search-field">
            <Search size={18} aria-hidden="true" />
            <span className="visually-hidden">{t("accessibility.search")}</span>
            <input type="search" placeholder={t("search.placeholder")} />
            <kbd>⌘ K</kbd>
          </label>
          <div className="topbar__actions">
            <button
              className="icon-button"
              type="button"
              aria-label={t("accessibility.notifications")}
            >
              <Bell size={19} />
              <span className="notification-dot" aria-hidden="true" />
            </button>
            <button
              className="avatar-button"
              type="button"
              aria-label={`TL ${t("accessibility.profileMenu")}`}
            >
              TL
            </button>
          </div>
        </header>
        <main id="main-content">{children}</main>
      </div>
    </div>
  );
}
