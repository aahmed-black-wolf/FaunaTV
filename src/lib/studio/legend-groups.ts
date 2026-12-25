import type { LegendRow } from "@/types/database";

export type LegendGroup<Row> = { legendId: string | null; legendName: string; rows: Row[] };

const DELETED_LEGEND = "أسطورة محذوفة";
const NO_LEGEND = "غير مرتبط";

export function latestLegendId(legends: LegendRow[]): string {
  let latest: LegendRow | null = null;
  for (const legend of legends) {
    if (!latest || Date.parse(legend.created_at) > Date.parse(latest.created_at)) latest = legend;
  }
  return latest?.id ?? "";
}

export function legendNameOf(legends: LegendRow[], legendId: string | null): string {
  if (!legendId) return NO_LEGEND;
  return legends.find((legend) => legend.id === legendId)?.name ?? DELETED_LEGEND;
}

/** Groups in the order of `legends`, then rows of deleted legends, then rows with no legend. */
export function groupRowsByLegend<Row extends { legend_id: string | null }>(
  rows: Row[],
  legends: LegendRow[]
): LegendGroup<Row>[] {
  const byLegend = Map.groupBy(rows, (row) => row.legend_id || null);
  const known = legends.map((legend) => legend.id);
  const ids = [...byLegend.keys()].filter((id) => id !== null);
  const deleted = ids.filter((id) => !known.includes(id));

  return [...known, ...deleted, null].flatMap((legendId) => {
    const group = byLegend.get(legendId);
    return group ? [{ legendId, legendName: legendNameOf(legends, legendId), rows: group }] : [];
  });
}

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

/** The new order of every row after one moved inside its group. Other groups keep their places. */
export function moveWithinGroup(
  allRows: { id: string }[],
  groupRows: { id: string }[],
  from: number,
  to: number
): string[] {
  const reordered = moveItem(
    groupRows.map((row) => row.id),
    from,
    to
  );
  const inGroup = new Set(reordered);
  let next = 0;
  return allRows.map((row) => (inGroup.has(row.id) ? reordered[next++] : row.id));
}
