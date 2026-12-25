"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/hooks/common/use-reveal";
import { ShelfRow } from "@/components/common/shelf-row";
import { SectionHeading } from "@/components/common/section-heading";
import { CategoryCard } from "@/components/common/category-card";
import type { CategoryBanner } from "@/lib/catalog/build-feed";

export function CategoryBanners({ banners }: { banners: CategoryBanner[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useTranslations();

  if (banners.length === 0) return null;

  return (
    <section id="worlds" className="relative scroll-mt-24 py-16 md:py-20">
      <div
        ref={revealRef}
        className="reveal page-container"
      >
        <SectionHeading
          className="mb-10 md:mb-14"
          eyebrow={t("home.categoryBanners.eyebrow")}
          title={t("home.categoryBanners.title")}
          subtitle={t("home.categoryBanners.subtitle")}
        />

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-6 md:gap-8">
            {banners.map((banner, i) => (
              <div
                key={banner.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <CategoryCard title={banner.title} image={banner.image} href={banner.href} />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
