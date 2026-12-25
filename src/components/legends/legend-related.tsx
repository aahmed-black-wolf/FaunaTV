"use client";

import { useTranslations } from "next-intl";
import { ShelfRow } from "@/components/common/shelf-row";
import { PosterCard } from "@/components/common/poster-card";
import { SectionHeading } from "@/components/common/section-heading";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export function LegendRelated({ items }: { items: ShelfCardData[] }) {
  const t = useTranslations();
  if (items.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24">
      <div className="wide-container">
        <header className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <SectionHeading
            className="min-w-0"
            eyebrow={t("legendPage.related.eyebrow")}
            title={t("legendPage.related.title")}
            subtitle={t("legendPage.related.subtitle")}
          />
          <span className="hidden shrink-0 pb-1 text-xs font-medium text-neutral-500 sm:inline">
            {items.length} {t("common.legendCountSuffix")}
          </span>
        </header>
        <ShelfRow gapClassName="gap-6 md:gap-7">
          {items.map((item) => (
            <PosterCard key={item.id} item={item} variant="icon" />
          ))}
        </ShelfRow>
      </div>
    </section>
  );
}
