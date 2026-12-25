"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/images/image-source";
import { Link } from "@/components/ui/link";
import { ArrowIcon } from "@/components/ui/icon";
import { LuxeCloseIcon, LuxeSearchIcon } from "@/components/ui/luxe-icons";
import { Logo } from "@/components/brand/logo";
import { Wordmark } from "@/components/brand/wordmark";
import type { ResultType, SearchResult } from "@/lib/search/build-results";
import { useSearchResults } from "@/hooks/search/use-search-results";
import { trackSearch } from "@/lib/analytics/track";

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

function highlight(text: string, query: string): ReactNode {
  if (!query) return text;
  const needle = normalize(query);
  const haystack = normalize(text);
  const index = haystack.indexOf(needle);
  if (index === -1) return text;

  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-[3px] bg-accent-gold/25 text-accent-gold-bright">
        {text.slice(index, index + needle.length)}
      </mark>
      {text.slice(index + needle.length)}
    </>
  );
}

const THUMB: Record<ResultType, string> = {
  legend: "h-[68px] w-[50px] rounded-xl",
  category: "h-14 w-14 rounded-xl",
  video: "h-[50px] w-[88px] rounded-lg",
};

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const locale = useLocale();
  const t = useTranslations();

  const trimmed = query.trim();
  const { results, isLoading } = useSearchResults(trimmed);

  useEffect(() => {
    if (!trimmed) return;
    const timer = window.setTimeout(() => trackSearch(trimmed, results.length), 600);
    return () => window.clearTimeout(timer);
  }, [trimmed, results.length]);

  const grouped = useMemo(() => {
    const groups: { type: ResultType; items: SearchResult[]; offset: number }[] = [];
    let offset = 0;
    for (const type of ["legend", "category", "video"] as ResultType[]) {
      const items = results.filter((r) => r.type === type);
      if (items.length === 0) continue;
      groups.push({ type, items, offset });
      offset += items.length;
    }
    return groups;
  }, [results]);

  const [lastTrimmed, setLastTrimmed] = useState(trimmed);
  if (trimmed !== lastTrimmed) {
    setLastTrimmed(trimmed);
    setActiveIndex(0);
  }

  useEffect(() => {
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((i) => (results.length === 0 ? 0 : (i + 1) % results.length));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((i) => (results.length === 0 ? 0 : (i - 1 + results.length) % results.length));
      } else if (event.key === "Enter") {
        const target = itemRefs.current[activeIndex];
        target?.click();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, activeIndex, results.length]);

  useEffect(() => {
    itemRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("search.dialogAria")}
      className="search-backdrop fixed inset-0 z-[60] flex justify-center overflow-y-auto px-4 pt-20 pb-16 sm:px-6 md:pt-24"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div aria-hidden="true" className="luxe-grid pointer-events-none fixed inset-0 -z-10 opacity-60" />

      <div className="search-panel w-full max-w-3xl">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <div className="flex flex-col gap-1">
              <Wordmark label={t("brand")} className="text-base" />
              <span className="text-nano font-semibold tracking-[0.24em] text-accent-gold/80">
                {t("search.eyebrow")}
              </span>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label={t("search.closeAria")} className="icon-orb">
            <LuxeCloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="glass-luxe border-luxe flex items-center gap-3 rounded-[1.75rem] p-2.5 ps-3 transition-shadow duration-500 focus-within:shadow-[0_24px_70px_-24px_rgb(var(--accent-gold-rgb)/0.55)]">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f6e3b8] via-[#d9b778] to-[#b48b4f] text-[#120e07] shadow-[0_10px_26px_-10px_rgb(var(--accent-gold-rgb)/0.9)]">
            <LuxeSearchIcon className="h-6 w-6" />
          </span>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search.placeholder")}
            aria-label={t("search.inputAria")}
            className="w-full min-w-0 bg-transparent px-2 font-heading text-xl font-bold text-white placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-neutral-500 focus:outline-none md:text-2xl"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label={t("search.clear")}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <LuxeCloseIcon className="h-4 w-4" />
            </button>
          )}
          <kbd className="kbd-luxe me-1 hidden sm:inline-flex">ESC</kbd>
        </div>

        {!trimmed && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="me-1 text-micro font-bold tracking-[0.18em] text-neutral-500">
              {t("search.popular")}
            </span>
            {(t.raw("hero.marquee") as string[]).slice(0, 6).map((term, i) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  inputRef.current?.focus();
                }}
                style={{ animationDelay: `${120 + i * 45}ms` }}
                className="chip-luxe animate-suggestion-in rounded-full px-4 py-1.5 text-caption font-semibold"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 flex items-center gap-3">
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-accent-gold" />
          <p className="text-micro font-bold tracking-[0.22em] text-neutral-400">
            {trimmed ? `${t("search.resultsCount")} · ${results.length}` : t("search.suggestions")}
          </p>
          <span aria-hidden="true" className="luxe-divider h-px flex-1" />
        </div>

        {results.length > 0 ? (
          <div className="mt-5 space-y-8">
            {grouped.map((group) => (
              <div key={group.type}>
                <p className="mb-3 flex items-center gap-2 px-1 text-micro font-bold tracking-[0.2em] text-accent-gold-bright/90">
                  {t(`search.groups.${group.type}`)}
                  <span className="rounded-full bg-accent-gold/10 px-2 py-0.5 text-[0.6rem] text-accent-gold/80">
                    {group.items.length}
                  </span>
                </p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {group.items.map((item, indexInGroup) => {
                    const flatIndex = group.offset + indexInGroup;
                    const isActive = flatIndex === activeIndex;
                    return (
                      <li key={`${item.type}-${item.id}`}>
                        <Link
                          ref={(node) => {
                            itemRefs.current[flatIndex] = node;
                          }}
                          href={item.href}
                          onClick={onClose}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          data-active={isActive}
                          style={{ animationDelay: `${Math.min(flatIndex, 10) * 35}ms` }}
                          className="search-row animate-suggestion-in group flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5 pe-4"
                        >
                          <span className={`relative shrink-0 overflow-hidden shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] ${THUMB[item.type]}`}>
                            <Image
                              src={item.image}
                              unoptimized={needsUnoptimized(item.image)}
                              alt=""
                              fill
                              sizes="80px"
                              className="object-cover transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-110"
                            />
                            <span aria-hidden="true" className="luxe-edge absolute inset-0" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-heading text-body font-bold text-white">
                              {highlight(item.title, trimmed)}
                            </span>
                            <span className="mt-1 block truncate text-caption text-neutral-400">
                              {highlight(item.subtitle, trimmed)}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`shrink-0 text-accent-gold-bright transition-all duration-500 ease-[var(--ease-cine)] ${
                              isActive ? "translate-x-0 opacity-100" : "opacity-0 ltr:-translate-x-1 rtl:translate-x-1"
                            }`}
                          >
                            <ArrowIcon direction={locale === "ar" ? "left" : "right"} className="h-4 w-4" />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        ) : isLoading ? (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2" aria-busy="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <li
                key={i}
                className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5 pe-4"
              >
                <span className={`skeleton shrink-0 ${THUMB.legend}`} />
                <span className="min-w-0 flex-1">
                  <span className="skeleton block h-3.5 w-2/5 rounded-md" />
                  <span className="skeleton mt-2 block h-3 w-3/5 rounded-md" />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="glass-luxe mt-6 flex flex-col items-center rounded-3xl px-6 py-12 text-center">
            <span className="icon-orb mb-4">
              <LuxeSearchIcon className="h-5 w-5" />
            </span>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">{t("search.noResults", { query: trimmed })}</p>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-micro leading-relaxed text-neutral-500">{t("search.footerNote")}</p>
          <div className="hidden shrink-0 items-center gap-4 text-micro text-neutral-500 sm:flex">
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-luxe">↑</kbd>
              <kbd className="kbd-luxe">↓</kbd>
              {t("search.hints.navigate")}
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-luxe">↵</kbd>
              {t("search.hints.open")}
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-luxe">ESC</kbd>
              {t("search.hints.close")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
