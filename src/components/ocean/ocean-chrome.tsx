"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useReveal } from "@/hooks/common/use-reveal";
import { Eyebrow } from "@/components/common/eyebrow";
import type { OceanZoneId } from "@/lib/ocean/zones";

export function OceanZone({
  id,
  tint,
  eyebrow,
  title,
  lede,
  cta,
  children,
  deferPaint = true,
  intrinsicHeight,
}: {
  id: OceanZoneId | string;
  tint: string;
  eyebrow: string;
  title: string;
  lede?: string;
  cta?: ReactNode;
  children: ReactNode;
  deferPaint?: boolean;
  intrinsicHeight?: number;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      data-ocean-zone={id}
      style={
        {
          "--zone-tint": tint,
          ...(deferPaint && intrinsicHeight
            ? { containIntrinsicSize: `auto ${intrinsicHeight}px` }
            : {}),
        } as CSSProperties
      }
      className={`reveal relative scroll-mt-24 py-14 md:py-20 ${deferPaint ? "defer-paint" : ""}`}
    >
      <div aria-hidden="true" className="ocean-zone-veil pointer-events-none absolute inset-0 -z-10" />

      <div className="page-container">
        <div className="mb-9 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span
              aria-hidden="true"
              className="ocean-rule mb-6 block h-px w-28 opacity-80"
            />
            <Eyebrow label={eyebrow} size="lg" />
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,1.2rem+1.9vw,2.85rem)] leading-[1.15] font-black tracking-[-0.015em] text-white">
              {title}
            </h2>
            {lede && (
              <p className="mt-4 text-lede leading-body text-neutral-300/75">{lede}</p>
            )}
          </div>

          {cta && <div className="shrink-0">{cta}</div>}
        </div>

        {children}
      </div>
    </section>
  );
}

export function ArchiveBand({
  id,
  children,
  className = "",
  deferPaint = true,
  intrinsicHeight,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  deferPaint?: boolean;
  intrinsicHeight?: number;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      style={
        deferPaint && intrinsicHeight
          ? ({ containIntrinsicSize: `auto ${intrinsicHeight}px` } as CSSProperties)
          : undefined
      }
      className={`reveal relative scroll-mt-24 ${deferPaint ? "defer-paint" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

export type DepthMark = { id: string; label: string; depth: string };

export function DepthMeter({
  marks,
  label,
}: {
  marks: DepthMark[];
  label: string;
}) {
  const [active, setActive] = useState<string>(marks[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = marks
      .map((mark) => document.getElementById(mark.id))
      .filter((node): node is HTMLElement => node !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px", threshold: 0 }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [marks]);

  return (
    <nav
      aria-label={label}
      className="pointer-events-none fixed start-0 top-1/2 z-30 hidden -translate-y-1/2 ps-5 lg:flex xl:ps-8"
    >
      <ol className="pointer-events-auto flex flex-col gap-0">
        {marks.map((mark, index) => {
          const isActive = active === mark.id;
          return (
            <li key={mark.id} className="flex">
              <a
                href={`#${mark.id}`}
                data-active={isActive}
                aria-current={isActive ? "true" : undefined}
                className={`ocean-meter-tick group/tick flex items-center gap-3 rounded-full py-2.5 pe-3 outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.7)] ${
                  isActive
                    ? "text-[rgb(var(--ocean-glow))] opacity-100"
                    : "text-neutral-500 opacity-55 hover:opacity-90"
                }`}
              >
                <span className="relative flex h-4 w-2 items-center justify-center">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2.5 bottom-1/2 w-px bg-[rgb(var(--ocean-tint)/0.35)]"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="ocean-meter-dot h-1.5 w-1.5 rounded-full bg-[rgb(var(--ocean-tint)/0.7)]"
                  />
                </span>

                <span className="flex flex-col leading-none">
                  <span className="text-nano font-bold tracking-[0.14em] uppercase">
                    {mark.label}
                  </span>
                  {mark.depth && (
                    <span dir="ltr" className="mt-1 text-nano tabular-nums opacity-70 rtl:text-right">
                      {mark.depth}
                    </span>
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
