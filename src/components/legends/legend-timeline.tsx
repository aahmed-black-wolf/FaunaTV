"use client";

import { useTranslations } from "next-intl";
import { useReveal } from "@/hooks/common/use-reveal";
import { Tag } from "@/components/ui/tag";
import { Eyebrow } from "@/components/common/eyebrow";
import type { LegendPageData } from "@/lib/legends/legend-page";

function TimelineItem({ event }: { event: LegendPageData["timeline"][number] }) {
  const revealRef = useReveal<HTMLLIElement>();

  return (
    <li ref={revealRef} className="reveal relative ps-10">
      <span
        className="absolute start-0 top-1.5 z-10 h-4 w-4 rounded-full border-2 border-accent-gold bg-background shadow-[0_0_16px_2px_rgb(var(--accent-gold-rgb)/0.5)]"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-2xl border border-edge transition-colors duration-300 hover:border-accent-gold/40">
        <div className="card-glass absolute inset-0" aria-hidden="true" />
        <div className="relative p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span dir="ltr" className="font-heading text-2xl font-black text-accent-gold md:text-3xl">
              {event.year}
            </span>
            {event.badge && <Tag>{event.badge}</Tag>}
          </div>
          <h3 className="mt-2 font-heading text-lg font-black text-white md:text-xl">
            {event.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-400 md:text-base">
            {event.description}
          </p>
        </div>
      </div>
    </li>
  );
}

export function LegendTimeline({ timeline }: { timeline: LegendPageData["timeline"] }) {
  const t = useTranslations();
  if (timeline.length === 0) return null;

  return (
    <section id="timeline" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <Eyebrow label={t("legendPage.timeline.eyebrow")} className="mb-10 md:mb-14" />

        <h2 className="mb-10 font-heading text-3xl font-black text-white md:mb-14 md:text-4xl">
          {t("legendPage.timeline.heading")}
        </h2>

        <ol className="relative space-y-10">
          <div
            aria-hidden="true"
            className="absolute start-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-gold/60 via-white/15 to-transparent"
          />
          {timeline.map((event) => (
            <TimelineItem key={event.id} event={event} />
          ))}
        </ol>
      </div>
    </section>
  );
}
