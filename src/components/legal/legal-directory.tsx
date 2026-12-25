"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import NextLink from "next/link";
import type { Locale } from "@/i18n/routing";
import { withLocale } from "@/i18n/href";
import { legalPath } from "@/lib/legal/legal-paths";
import { ChevronIcon, SearchIcon } from "@/components/ui/icon";

export type DirectoryEntry = {
  slug: string;
  short: string;
  summary: string;
  keywords: string[];
};

export type DirectoryGroup = {
  id: string;
  title: string;
  description: string;
  entries: DirectoryEntry[];
};

export function LegalDirectory({
  groups,
  locale,
  labels,
}: {
  groups: DirectoryGroup[];
  locale: Locale;
  labels: {
    filterPlaceholder: string;
    filterAria: string;
    noResults: string;
  };
}) {
  const t = useTranslations("legal");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        entries: group.entries.filter((entry) =>
          [entry.short, entry.summary, ...entry.keywords]
            .join(" ")
            .toLowerCase()
            .includes(q)
        ),
      }))
      .filter((group) => group.entries.length > 0);
  }, [groups, query]);

  const total = filtered.reduce((sum, group) => sum + group.entries.length, 0);

  return (
    <div>
      <div className="relative max-w-xl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-5 flex items-center text-neutral-500"
        >
          <SearchIcon className="h-4 w-4" />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.filterPlaceholder}
          aria-label={labels.filterAria}
          className="w-full rounded-full border border-edge bg-white/[0.03] py-3.5 pe-5 ps-12 text-sm text-foreground transition-colors duration-300 placeholder:text-neutral-500 focus:border-accent-gold/60 focus:outline-none"
        />
      </div>

      <p aria-live="polite" className="mt-3 text-caption text-neutral-500">
        {t("filterCount", { n: total })}
      </p>

      {total === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-edge bg-white/[0.02] px-6 py-10 text-center text-sm text-neutral-400">
          {labels.noResults}
        </p>
      ) : (
        <div className="mt-12 space-y-16">
          {filtered.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <h2
                id={`group-${group.id}`}
                className="font-heading text-h3 font-black text-white"
              >
                {group.title}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-neutral-400">
                {group.description}
              </p>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.entries.map((entry) => (
                  <li key={entry.slug}>
                    <NextLink
                      href={withLocale(legalPath(entry.slug), locale)}
                      className="group flex h-full flex-col rounded-2xl border border-edge bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-gold/40 hover:bg-accent-gold/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 md:p-6"
                    >
                      <span className="font-heading text-base font-bold text-white transition-colors duration-300 group-hover:text-accent-gold">
                        {entry.short}
                      </span>
                      <span className="mt-2.5 flex-1 text-caption leading-[1.75] text-neutral-500">
                        {entry.summary}
                      </span>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-caption font-semibold text-accent-gold/80">
                        <ChevronIcon direction="left" className="h-3 w-3" />
                      </span>
                    </NextLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
