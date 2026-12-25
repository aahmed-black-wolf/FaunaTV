"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/hooks/common/use-reveal";
import { ShelfRow } from "@/components/common/shelf-row";
import { PosterCard } from "@/components/common/poster-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Link } from "@/components/ui/link";
import { ArrowIcon } from "@/components/ui/icon";
import type { CategorySection } from "@/lib/catalog/build-feed";

export function CategorySections({ sections }: { sections: CategorySection[] }) {
  if (sections.length === 0) return null;

  return (
    <>
      {sections.map((section) => (
        <CategoryRail key={section.slug} section={section} />
      ))}
    </>
  );
}

function CategoryRail({ section }: { section: CategorySection }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useTranslations();

  return (
    <section
      id={section.slug}
      ref={revealRef}
      className="reveal relative scroll-mt-24 py-14 md:py-18"
    >
      <div className="page-container">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <SectionHeading
              eyebrow={t("categoryPage.eyebrow")}
              title={section.title}
              scale="compact"
            />
            {section.description && (
              <p className="mt-2 max-w-xl text-caption leading-relaxed text-neutral-500">
                {section.description}
              </p>
            )}
          </div>

          <Link
            href={section.href}
            className="group inline-flex shrink-0 items-center gap-2 pb-1 text-caption font-bold text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
          >
            {t("categoryPage.seeAll")}
            <ArrowIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </header>

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-4 md:gap-5">
            {section.items.map((item, i) => (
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