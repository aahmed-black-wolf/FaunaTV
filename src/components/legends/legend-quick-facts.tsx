"use client";

import { useReveal } from "@/hooks/common/use-reveal";
import type { LegendPageData } from "@/lib/legends/legend-page";

export function LegendQuickFacts({ legend }: { legend: LegendPageData["legend"] }) {
  const revealRef = useReveal<HTMLElement>();
  const stats = Object.entries(legend.stats ?? {});
  if (stats.length === 0) return null;

  return (
    <section
      ref={revealRef}
      className="reveal relative wide-container"
    >
      <div className="ambient-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="glass-luxe relative flex flex-wrap items-center justify-center gap-x-10 gap-y-6 rounded-[2rem] px-6 py-8">
        {stats.map(([key, value], i) => (
          <div key={key} className="flex items-center gap-10">
            {i > 0 && (
              <span aria-hidden="true" className="hidden h-8 w-px bg-white/10 sm:block" />
            )}
            <div className="text-center">
              <p className="text-luxe font-heading text-2xl font-black md:text-4xl">
                {value}
              </p>
              <p className="mt-1 text-xs text-neutral-400">{key}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
