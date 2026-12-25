import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/common/section-heading";
import type { LegendPageData } from "@/lib/legends/legend-page";
import { LegendSplit } from "./legend-split";

export function LegendTimeline({ timeline }: { timeline: LegendPageData["timeline"] }) {
  const t = useTranslations("legendPage.timeline");
  if (timeline.length === 0) return null;

  return (
    <section id="timeline" className="border-t border-white/10 py-12 md:py-16">
      <LegendSplit aside={<SectionHeading title={t("heading")} />}>
        <ol>
          {timeline.map((event) => (
            <li
              key={event.id}
              className="relative border-s border-white/15 ps-6 pb-8 last:border-transparent last:pb-0 md:ps-8"
            >
              <span
                aria-hidden="true"
                className="absolute -start-[7px] top-2 h-[13px] w-[13px] rounded-full bg-accent-gold ring-4 ring-background"
              />
              <p className="flex flex-wrap items-baseline gap-x-3">
                <bdi className="text-xl font-bold text-accent-gold tabular-nums md:text-2xl">
                  {event.year}
                </bdi>
                {event.badge && <span className="text-caption text-neutral-400">{event.badge}</span>}
              </p>
              <h3 className="mt-1 font-sans text-lg leading-snug font-bold text-white">{event.title}</h3>
              <p className="mt-1.5 text-body leading-relaxed text-neutral-300">{event.description}</p>
            </li>
          ))}
        </ol>
      </LegendSplit>
    </section>
  );
}
