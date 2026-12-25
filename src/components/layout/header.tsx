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

const SearchOverlay = dynamic(() => import("@/components/search/search-overlay").then((module) => module.SearchOverlay), {
  ssr: false,
  loading: () => null,
});

type NavItem = { id: string; title: string };

export function Header({ chrome }: { chrome: ChromeNav }) {
  const [isScrolled, setIsScrolled] = useState(false);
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
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        setIsScrolled(window.scrollY > 40);
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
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
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-8 rounded-full px-4 transition-[background-color,border-color,box-shadow,padding] duration-700 ease-[var(--ease-cine)] sm:px-6 ${
            isScrolled
              ? "glass-luxe glass-luxe-dark"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3.5 outline-none"
            aria-label={t("header.homeAria")}
          >
            <Logo
              size={isScrolled ? 40 : 46}
              eager
              className="transition-[width,height,transform] duration-700 ease-[var(--ease-cine)] group-hover:scale-105"
            />
            <span className="flex flex-col items-start gap-1">
              <Wordmark label={t("brand")} className="text-[1.15rem] sm:text-[1.3rem]" />
              <span
                aria-hidden="true"
                dir="ltr"
                className="hidden items-center gap-1.5 font-luxe text-[0.5rem] font-medium tracking-[0.42em] text-accent-gold/75 sm:flex"
              >
                <span className="h-px w-3 bg-accent-gold/50" />
                ARCHIVE OF LEGENDS
              </span>
            </span>
          </Link>

          <nav className="hidden min-w-0 items-center gap-0.5 md:flex" aria-label={t("header.mainNavAria")}>
            {sections.map((section) => (
              <Link
                key={section.id}
                href={`/#${section.id}`}
                className="group/link relative truncate rounded-full px-4 py-2.5 text-caption font-semibold tracking-[0.02em] text-neutral-300/80 transition-colors duration-300 hover:text-accent-gold-bright"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 scale-90 rounded-full border border-accent-gold/20 bg-accent-gold/[0.06] opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-cine)] group-hover/link:scale-100 group-hover/link:opacity-100"
                />
                <span className="relative">{section.title}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4.5 bottom-1.5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-accent-gold to-transparent transition-transform duration-500 ease-[var(--ease-cine)] group-hover/link:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <Link
              href={user ? "/profile" : "/login"}
              aria-label={user ? t("header.profileAria") : t("header.loginAria")}
              className="icon-orb hidden! sm:inline-flex!"
            >
              <LuxeUserIcon className="h-5 w-5" />
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t("header.searchAria")}
              className="icon-orb"
            >
              <LuxeSearchIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t("header.openMenuAria")}
              aria-expanded={menuOpen}
              className="icon-orb md:hidden!"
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
      className="fixed inset-0 z-[55] md:hidden"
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
            <Wordmark label={t("brand")} className="text-lg" />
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
              className="animate-suggestion-in border-b border-white/[0.06] py-4 font-heading text-xl font-bold text-white/90 transition-colors duration-300 hover:text-accent-gold"
            >
              {section.title}
            </Link>
          ))}
        </nav>

        <LanguageSwitcher variant="list" className="mt-8" />

        <Link
          href={user ? "/profile" : "/login"}
          onClick={onClose}
          className="btn-ghost-luxe mt-4 flex items-center gap-3 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors duration-300"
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
