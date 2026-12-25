"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/hooks/common/use-reveal";
import { ShelfRow } from "@/components/common/shelf-row";
import { VideoCard } from "@/components/common/video-card";
import { SectionHeading } from "@/components/common/section-heading";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export function DocumentaryReel({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useTranslations();

  if (items.length === 0) return null;

  return (
    <section
      id="documentaries"
      ref={revealRef}
      className="reveal relative scroll-mt-24 overflow-hidden py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-5 opacity-[0.06]"
        aria-hidden="true"
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <span key={i} className="h-1 w-1 shrink-0 rounded-full bg-white" />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-accent-gold/[0.03] to-transparent" />

      <div className="relative page-container">
        <SectionHeading
          className="mb-8"
          eyebrow={t("home.documentaryReel.eyebrow")}
          title={t("home.documentaryReel.title")}
          subtitle={t("home.documentaryReel.subtitle")}
        />

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-5 md:gap-6" initialCount={Infinity}>
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <VideoCard
                  href={item.href}
                  title={item.title}
                  subtitle={item.subtitle}
                  badge={item.badge || item.kicker}
                  image={item.image}
                />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
