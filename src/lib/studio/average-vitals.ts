import type { AnalyticsEvent } from "@/lib/db/admin-analytics";

/** The mean of each Core Web Vital over the given `vital` events. */
export function averageVitals(events: AnalyticsEvent[]): Record<string, number> {
  const totals = new Map<string, { sum: number; count: number }>();
  for (const { metadata } of events) {
    const name = String(metadata.name ?? "");
    if (!name) continue;
    const total = totals.get(name) ?? { sum: 0, count: 0 };
    totals.set(name, { sum: total.sum + Number(metadata.value ?? 0), count: total.count + 1 });
  }
  return Object.fromEntries([...totals].map(([name, { sum, count }]) => [name, sum / count]));
}
