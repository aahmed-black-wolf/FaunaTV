import type { LegendPageData } from "@/lib/legends/legend-page";

export function LegendQuickFacts({ stats }: { stats: LegendPageData["legend"]["stats"] }) {
  return (
    <dl className="divide-y divide-white/10">
      {Object.entries(stats ?? {}).map(([label, value]) => (
        <div key={label} className="py-3 first:pt-0 last:pb-0">
          <dt className="text-caption text-neutral-400">{label}</dt>
          <dd className="mt-0.5 text-body leading-relaxed font-semibold text-white">
            <bdi>{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}
