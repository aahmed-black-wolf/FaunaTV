"use client";

import { useTranslations } from "next-intl";
import { ShelfRow } from "@/components/common/shelf-row";
import { PosterCard } from "@/components/common/poster-card";
import { SectionHeading } from "@/components/common/section-heading";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export function LegendRelated({ items }: { items: ShelfCardData[] }) {
  const t = useTranslations("legendPage.related");
  if (items.length === 0) return null;

  return (
    <section className="border-t border-white/10 py-12 md:py-16">
      <div className="page-container">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} className="mb-5 md:mb-6" />
        <ShelfRow>
          {items.map((item) => (
            <PosterCard key={item.id} item={item} variant="medium" />
          ))}
        </ShelfRow>
      </div>
    </section>
  );
}
