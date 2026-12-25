"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Link } from "@/components/ui/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { Wordmark } from "@/components/brand/wordmark";
import { Logo } from "@/components/brand/logo";
import { LuxeCloseIcon, LuxeMenuIcon, LuxeSearchIcon, LuxeUserIcon } from "@/components/ui/luxe-icons";
import type { ChromeNav } from "@/lib/layout/chrome";
import { useAuth } from "@/hooks/auth/use-auth";
import { useHeaderState } from "@/hooks/layout/use-header-state";

const SearchOverlay = dynamic(() => import("@/components/search/search-overlay").then((module) => module.SearchOverlay), {
  ssr: false,
  loading: () => null,
});

type NavItem = { id: string; title: string };

export function Header({ chrome }: { chrome: ChromeNav }) {
  const headerState = useHeaderState();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations();
  const { user } = useAuth();

  const sections: NavItem[] = chrome.sections;

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        data-state={headerState === "hidden" && (menuOpen || searchOpen) ? "floating" : headerState}
        className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4"
      >
        <div className="header-glass mx-auto flex h-16 max-w-[1452px] items-center gap-2 rounded-[1.375rem] ps-3 pe-2.5 sm:gap-3 sm:ps-4 lg:gap-7">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-full"
            aria-label={t("header.homeAria")}
          >
            <Logo size={40} halo={false} eager />
            <Wordmark label={t("brand")} slogan={t("slogan")} className="text-[0.92rem] min-[400px]:text-[1.1rem] lg:text-[1.35rem]" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={t("header.mainNavAria")}>
            {sections.map((section) => (
              <Link
                key={section.id}
                href={`/#${section.id}`}
                className="rounded-xl px-3.5 py-2.5 text-[0.95rem] font-semibold whitespace-nowrap text-neutral-200 transition-colors duration-200 hover:bg-white/[0.08] hover:text-white"
              >
                {section.title}
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-keyshortcuts="Control+K Meta+K"
              className="header-button hidden w-60 gap-2.5 px-4 text-start text-sm xl:flex"
            >
              <LuxeSearchIcon className="h-5 w-5 shrink-0" />
              {t("header.searchAria")}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t("header.searchAria")}
              aria-keyshortcuts="Control+K Meta+K"
              className="header-button flex w-11 justify-center xl:hidden!"
            >
              <LuxeSearchIcon className="h-5 w-5" />
            </button>

            <LanguageSwitcher />

            <Link
              href={user ? "/profile" : "/login"}
              aria-label={user ? t("header.profileAria") : t("header.loginAria")}
              className="header-button hidden w-11 justify-center sm:flex"
            >
              <LuxeUserIcon className="h-6 w-6" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t("header.openMenuAria")}
              aria-expanded={menuOpen}
              className="header-button flex w-11 justify-center lg:hidden!"
            >
              <LuxeMenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        sections={sections}
        user={user}
        onSearch={() => {
          setMenuOpen(false);
          setSearchOpen(true);
        }}
      />

      {searchOpen && (
        <SearchOverlay onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}

function MobileNav({
  open,
  onClose,
  sections,
  onSearch,
  user,
}: {
  open: boolean;
  onClose: () => void;
  sections: NavItem[];
  onSearch: () => void;
  user: ReturnType<typeof useAuth>["user"];
}) {
  const t = useTranslations();
  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("header.mobileNavAria")}
      className="fixed inset-0 z-[55] lg:hidden"
      onKeyDown={handleKeyDown}
    >
      <div
        className="absolute inset-0 bg-background/90"
        style={{ animation: "fade-up 0.35s var(--ease-cine) both" }}
        onClick={onClose}
      />
      <div
        className="absolute inset-y-0 end-0 flex w-[84%] max-w-sm flex-col border-s border-edge bg-[#0b0b0e] px-7 pt-7 pb-8 shadow-[-50px_0_100px_-40px_rgba(0,0,0,0.95)]"
        style={{ animation: "panel-in 0.45s var(--ease-cine) both" }}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <Logo size={38} />
            <Wordmark label={t("brand")} slogan={t("slogan")} className="text-lg" />
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("header.closeMenuAria")}
            className="icon-orb"
          >
            <LuxeCloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-10 flex flex-col" aria-label={t("header.mobileNavLabelAria")}>
          {sections.map((section, i) => (
            <Link
              key={section.id}
              href={`/#${section.id}`}
              onClick={onClose}
              style={{ animationDelay: `${80 + i * 55}ms` }}
              className="animate-suggestion-in border-b border-white/[0.06] py-4 text-lg font-semibold text-white/90 transition-colors duration-300 hover:text-accent-gold"
            >
              {section.title}
            </Link>
          ))}
        </nav>

        <Link
          href={user ? "/profile" : "/login"}
          onClick={onClose}
          className="btn-ghost-luxe mt-8 flex items-center gap-3 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors duration-300"
        >
          <LuxeUserIcon className="h-5 w-5 shrink-0" />
          {user ? t("header.profileAria") : t("header.loginAria")}
        </Link>

        <button
          type="button"
          onClick={onSearch}
          className="btn-ghost-luxe mt-4 flex items-center gap-3 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors duration-300"
        >
          <LuxeSearchIcon className="h-5 w-5 shrink-0" />
          {t("header.searchAria")}
        </button>
      </div>
    </div>
  );
}
