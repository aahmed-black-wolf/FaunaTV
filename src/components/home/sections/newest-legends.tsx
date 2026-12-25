"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/hooks/common/use-reveal";
import { ShelfRow } from "@/components/common/shelf-row";
import { PosterCard } from "@/components/common/poster-card";
import { SectionHeading } from "@/components/common/section-heading";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export function NewestLegends({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useTranslations();

  if (items.length === 0) return null;

  return (
    <section
      id="newest"
      ref={revealRef}
      className="reveal relative scroll-mt-24 py-14 md:py-18"
    >
      <div className="page-container">
        <header className="mb-7 flex items-end justify-between gap-6">
          <SectionHeading eyebrow={t("home.newest.eyebrow")} title={t("home.newest.title")} scale="compact" />
          <span className="hidden shrink-0 pb-1 text-xs font-medium text-neutral-500 sm:inline">
            {items.length} {t("common.legendCountSuffix")}
          </span>
        </header>

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-4 md:gap-5">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <PosterCard item={item} variant="compact" />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
