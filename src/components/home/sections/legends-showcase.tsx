"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/hooks/common/use-reveal";
import { ShelfRow } from "@/components/common/shelf-row";
import { PosterCard } from "@/components/common/poster-card";
import { SectionHeading } from "@/components/common/section-heading";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export function LegendsShowcase({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useTranslations();

  if (items.length === 0) return null;

  return (
    <section
      id="legends"
      className="relative scroll-mt-24 py-8 pb-28 md:pb-36"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[80%] bg-[radial-gradient(60%_50%_at_50%_30%,rgb(var(--accent-gold-rgb) / 0.11)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div
        ref={revealRef}
        className="reveal relative page-container"
      >
        <SectionHeading
          className="mb-12 md:mb-16"
          scale="headline"
          eyebrow={t("home.legendsShowcase.eyebrow")}
          title={t("home.legendsShowcase.title")}
          subtitle={t("home.legendsShowcase.subtitle")}
        />

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-8 md:gap-12">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <PosterCard item={item} variant="icon" />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
