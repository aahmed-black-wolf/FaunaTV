"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Link } from "@/components/ui/link";
import { Header } from "@/components/layout/header";
import { HeroStats } from "./hero-stats";
import { Logo } from "@/components/brand/logo";
import { Wordmark } from "@/components/brand/wordmark";
import { ArrowIcon, PlayIcon, SearchIcon } from "@/components/ui/icon";
import type { HomeFeed } from "@/lib/catalog/build-feed";
import type { LegendCardRow } from "@/lib/catalog/card-projection";
import { useChromeNav } from "@/hooks/layout/use-chrome-nav";

const SearchOverlay = dynamic(() => import("@/components/search/search-overlay").then((module) => module.SearchOverlay), {
  ssr: false,
  loading: () => null,
});

export function Hero({
  legends,
  stats,
  feed,
}: {
  legends: LegendCardRow[];
  stats: { legendsCount: number; documentariesCount: number; worldsCount: number };
  feed: HomeFeed;
}) {
  const [heroSearchOpen, setHeroSearchOpen] = useState(false);
  const t = useTranslations();
  const locale = useLocale();
  const chrome = useChromeNav(feed, legends);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setHeroSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const words = t("hero.title").split(" ");
  const forward = locale === "ar" ? "left" : "right";

  return (
    <section className="relative flex min-h-[clamp(680px,100vh,1200px)] w-full flex-col overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
        <div className="luxe-orbit absolute top-[34%] left-1/2 aspect-square w-[min(94vw,900px)] rounded-full border border-accent-gold/[0.16]">
          <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold-bright shadow-[0_0_18px_4px_rgb(var(--accent-gold-rgb)/0.7)]" />
          <span className="absolute top-1/2 right-0 h-1 w-1 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold/80" />
        </div>
        <div className="luxe-orbit absolute top-[34%] left-1/2 aspect-square w-[min(72vw,660px)] rounded-full border border-dashed border-white/[0.08]">
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_3px_rgba(255,255,255,0.6)]" />
        </div>
        <div className="absolute top-[34%] left-1/2 h-[min(50vw,460px)] w-[min(50vw,460px)] -translate-x-1/2 -translate-y-1/2 glow-gold" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-8 z-10 hidden md:block">
        <span className="absolute top-20 left-0 h-10 w-10 border-t border-l border-accent-gold/40" />
        <span className="absolute top-20 right-0 h-10 w-10 border-t border-r border-accent-gold/40" />
        <span className="absolute bottom-0 left-0 h-10 w-10 border-b border-l border-accent-gold/40" />
        <span className="absolute right-0 bottom-0 h-10 w-10 border-r border-b border-accent-gold/40" />
        <span
          dir="ltr"
          className="absolute top-24 left-4 flex items-center gap-2 font-wordmark text-[10px] tracking-[0.3em] text-white/45"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
          REC · 4K
        </span>
        <span
          dir="ltr"
          className="absolute top-24 right-4 font-wordmark text-[10px] tracking-[0.3em] text-white/35"
        >
          EST. ARCHIVE
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[20rem]" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 via-45% to-transparent" />
      </div>

      <Header chrome={chrome} />

      <div className="relative z-20 flex w-full flex-1 items-center justify-center px-6 pt-36 pb-10 md:pt-40">
        <div className="relative flex w-full max-w-6xl flex-col items-center text-center">
          <div className="relative flex flex-col items-center">
            <div aria-hidden="true" className="emblem-rays pointer-events-none absolute top-[-144px] left-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full" />
            <Logo size={132} bezel preload />

            <Wordmark
              variant="monument"
              label={t("brand")}
              className="mt-12 text-[clamp(2.3rem,0.3rem+9.2vw,8.5rem)]"
            />

            <div className="mt-5 flex items-center gap-4">
              <span aria-hidden="true" className="brand-rule w-10 origin-right sm:w-20" />
              <span className="animate-fade-up text-micro font-semibold tracking-[0.3em] text-accent-gold-bright sm:text-caption">
                {t("hero.eyebrow")}
              </span>
              <span aria-hidden="true" className="brand-rule brand-rule-end w-10 origin-left sm:w-20" />
            </div>
          </div>

          <h1 className="mt-10 font-heading text-[clamp(1.9rem,1.1rem+2.8vw,3.6rem)] leading-[1.15] font-black tracking-[-0.015em]">
            {words.map((word, i) => (
              <span key={`${word}-${i}`}>
                <span className={i >= words.length - 2 ? "text-luxe" : "text-silk"}>{word}</span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <div aria-hidden="true" className="animate-fade-up mt-7 flex items-center gap-4">
            <span className="luxe-divider w-16 sm:w-24" />
            <span className="h-1.5 w-1.5 rotate-45 bg-accent-gold shadow-[0_0_10px_rgb(var(--accent-gold-rgb)/0.8)]" />
            <span className="luxe-divider w-16 sm:w-24" />
          </div>

          <p className="animate-fade-up mx-auto mt-6 max-w-xl text-lede leading-body text-neutral-300/85">
            {t("hero.subtitle")}
          </p>

          <div className="animate-fade-up mt-9 w-full max-w-2xl">
            <button
              type="button"
              onClick={() => setHeroSearchOpen(true)}
              aria-haspopup="dialog"
              aria-label={t("header.searchAria")}
              aria-keyshortcuts="Control+K Meta+K"
              className="group glass-luxe border-luxe relative flex w-full items-center gap-4 rounded-full py-2 ps-6 pe-2 text-start transition-colors duration-500 ease-[var(--ease-cine)] hover:bg-white/[0.08] focus-visible:outline-none"
            >
              <SearchIcon className="h-5 w-5 shrink-0 text-accent-gold transition-transform duration-500 group-hover:scale-110" />
              <span className="flex-1 truncate py-2.5 text-body text-neutral-400 transition-colors duration-300 group-hover:text-neutral-200">
                {t("hero.searchPlaceholder")}
              </span>
              <span
                aria-hidden="true"
                dir="ltr"
                className="hidden shrink-0 items-center rounded-full border border-white/10 bg-black/30 px-3.5 py-2 font-wordmark text-[10px] tracking-widest text-neutral-400 sm:flex"
              >
                CTRL K
              </span>
            </button>
          </div>

          <div className="animate-fade-up mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <Link
              href="#legends"
              className="btn-luxe group inline-flex items-center justify-center gap-3 rounded-full py-3 ps-9 pe-3 text-sm font-extrabold tracking-wide transition-[box-shadow] duration-500"
            >
              {t("hero.exploreCta")}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/85 text-accent-gold-bright transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-110">
                <ArrowIcon direction={forward} className="h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              href="#documentaries"
              className="btn-ghost-luxe group inline-flex items-center justify-center gap-3 rounded-full py-3 ps-3 pe-9 text-sm font-bold transition-colors duration-500"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-colors duration-500 group-hover:border-accent-gold/60">
                <PlayIcon className="h-3 w-3" />
              </span>
              {t("hero.documentariesCta")}
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-20 flex shrink-0 flex-col items-center gap-7 pb-8 sm:pb-10">
        <div className="glass-luxe rounded-2xl px-8 py-5 sm:px-12">
          <HeroStats stats={stats} />
        </div>

        <div aria-hidden="true" dir="ltr" className="flex w-full justify-center overflow-hidden">
          {(t.raw("hero.marquee") as string[]).map((label) => (
            <span key={label} className="flex shrink-0 items-center">
              <span className="px-8 font-heading text-lg font-extrabold tracking-wide text-white/[0.18] sm:text-xl">
                {label}
              </span>
              <span className="text-[10px] text-accent-gold/60">✦</span>
            </span>
          ))}
        </div>

        <span className="flex flex-col items-center gap-2.5 text-nano tracking-[0.25em] text-neutral-500">
          {t("hero.scrollHint")}
          <span className="flex h-9 w-[22px] justify-center rounded-full border border-edge-strong" aria-hidden="true">
            <span className="mt-[8px] block h-1.5 w-1 animate-scroll-bob rounded-full bg-accent-gold" />
          </span>
        </span>
      </div>

      {heroSearchOpen && (
        <SearchOverlay onClose={() => setHeroSearchOpen(false)} />
      )}
    </section>
  );
}
