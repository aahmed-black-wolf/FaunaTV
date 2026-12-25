import type { LegendCardRow } from "./card-projection";

export const MIN_GROUP_SIZE = 3;

export const CATEGORY_LABELS_AR: Record<string, string> = {
  predators: "الشخصيات الأسطورية",
  survival: "قصص النجاة",
  ocean: "أعماق المحيط",
  battles: "معارك الحياة البرية",
};

export function slugifyWorldKey(text: string): string {
  return text.trim().replace(/\s+/g, "-");
}

export function canonicalGroupKey(legend: LegendCardRow): string {
  return legend.sub_category?.trim() || CATEGORY_LABELS_AR[legend.category] || legend.category;
}

export function worldGroupCandidates(
  legends: LegendCardRow[],
  premiumSlugs: ReadonlySet<string>
): LegendCardRow[] {
  return legends.filter(
    (legend) => !premiumSlugs.has(legend.category) && legend.category !== "predators"
  );
}

export function bucketLegendsByWorld(
  candidates: LegendCardRow[]
): Map<string, LegendCardRow[]> {
  const groups = new Map<string, LegendCardRow[]>();
  const addTo = (key: string, row: LegendCardRow) => {
    const bucket = groups.get(key);
    if (bucket) bucket.push(row);
    else groups.set(key, [row]);
  };

  for (const legend of candidates) addTo(canonicalGroupKey(legend), legend);

  for (const [key, items] of [...groups]) {
    if (items.length >= MIN_GROUP_SIZE) continue;
    groups.delete(key);
    for (const row of items) addTo(CATEGORY_LABELS_AR[row.category] || row.category, row);
  }

  return groups;
}

export function findLegacyWorld(
  legends: LegendCardRow[],
  premiumSlugs: ReadonlySet<string>,
  id: string
): { key: string; id: string; items: LegendCardRow[] } | null {
  let decoded = id;
  try {
    decoded = decodeURIComponent(id);
  } catch {
  }

  const buckets = bucketLegendsByWorld(worldGroupCandidates(legends, premiumSlugs));
  for (const [key, items] of buckets) {
    if (slugifyWorldKey(key) === decoded) return { key, id: decoded, items };
  }
  return null;
}
