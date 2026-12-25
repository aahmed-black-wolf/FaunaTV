"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/hooks/common/use-reveal";
import { ShelfRow } from "@/components/common/shelf-row";
import { PosterCard } from "@/components/common/poster-card";
import { SectionHeading } from "@/components/common/section-heading";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export function DiscoverChapter({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useTranslations();

  if (items.length === 0) return null;

  return (
    <section
      id="discover"
      ref={revealRef}
      className="reveal relative scroll-mt-24 py-16 md:py-20"
    >
      <div className="page-container">
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <SectionHeading eyebrow={t("home.discover.eyebrow")} title={t("home.discover.title")} />
          <div className="flex items-end">
            <p className="text-sm leading-[2] text-neutral-400 md:text-body">
              {t("home.discover.description")}
            </p>
          </div>
        </div>

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-6 md:gap-8">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <PosterCard item={item} variant="collection" />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
