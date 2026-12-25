"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { useGridReveal } from "@/hooks/common/use-reveal";
import { Eyebrow } from "@/components/common/eyebrow";
import type { LegendPageData } from "@/lib/legends/legend-page";
import { proxiedMediaUrl } from "@/lib/images/media-proxy";

const SPAN_PATTERN = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
];

export function LegendGallery({ chapters }: { chapters: LegendPageData["chapters"] }) {
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useTranslations();

  const seen = new Map<string, string>();
  for (const chapter of chapters) {
    if (chapter.image_url && !seen.has(chapter.image_url)) {
      seen.set(chapter.image_url, chapter.title);
    }
  }
  const images = [...seen.entries()];

  if (images.length < 2) return null;

  return (
    <section className="relative py-16 md:py-24">
      <div className="wide-container">
        <Eyebrow label={t("legendPage.gallery.eyebrow")} className="mb-10 md:mb-14" />

        <div
          ref={gridRef}
          className="grid auto-rows-[140px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[180px] sm:grid-cols-4 md:gap-4"
        >
          {images.map(([url, title], i) => (
            <div
              key={url}
              className={`reveal-stagger group relative overflow-hidden rounded-2xl border border-edge shadow-[var(--shadow-cine-sm)] transition-shadow duration-500 ease-[var(--ease-cine)] hover:shadow-[var(--shadow-cine-md)] ${
                revealed ? "reveal-in" : ""
              } ${SPAN_PATTERN[i % SPAN_PATTERN.length]}`}
              style={{ "--stagger-index": Math.min(i, 8) } as CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={proxiedMediaUrl(url)}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-500 ease-[var(--ease-cine)] group-hover:opacity-100" />
              <p className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 p-4 text-sm font-bold text-white opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-cine)] group-hover:translate-y-0 group-hover:opacity-100">
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
