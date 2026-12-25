import { describe, expect, it } from "vitest";
import { groupRowsByLegend, latestLegendId, moveWithinGroup } from "@/lib/studio/legend-groups";
import { legendRow } from "../fixtures";

const legends = [
  legendRow({ id: "a", name: "أ", created_at: "2026-01-01T00:00:00Z" }),
  legendRow({ id: "b", name: "ب", created_at: "2026-03-01T00:00:00Z" }),
];

it("orders groups by legend, then deleted legends, then rows with none", () => {
  const rows = [null, "gone", "b", "a", "b"].map((legend_id, id) => ({ id, legend_id }));
  const groups = groupRowsByLegend(rows, legends);
  expect(groups.map((group) => [group.legendId, group.rows.map((row) => row.id)])).toEqual([
    ["a", [3]],
    ["b", [2, 4]],
    ["gone", [1]],
    [null, [0]],
  ]);
});

it("finds the newest legend", () => {
  expect(latestLegendId(legends)).toBe("b");
  expect(latestLegendId([])).toBe("");
});

describe("moveWithinGroup", () => {
  const ids = (text: string) => [...text].map((id) => ({ id }));

  it("moves a row without touching the places of other groups", () => {
    expect(moveWithinGroup(ids("1a2b3"), ids("123"), 2, 0).join("")).toBe("3a1b2");
  });
});
