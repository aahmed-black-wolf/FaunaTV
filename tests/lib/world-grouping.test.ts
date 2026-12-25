import { describe, expect, it } from "vitest";
import {
  bucketLegendsByWorld,
  findLegacyWorld,
  worldGroupCandidates,
} from "@/lib/catalog/world-grouping";
import { legendCard } from "../fixtures";

const many = (count: number, category: string, sub_category: string | null) =>
  Array.from({ length: count }, (_, i) =>
    legendCard({ id: `${category}-${sub_category}-${i}`, category, sub_category })
  );

describe("world grouping", () => {
  it("folds a group that is too small into its category", () => {
    const groups = bucketLegendsByWorld([
      ...many(3, "survival", "الطيور الجارحة"),
      ...many(2, "survival", "أسود"),
    ]);
    expect([...groups].map(([key, rows]) => [key, rows.length])).toEqual([
      ["الطيور الجارحة", 3],
      ["قصص النجاة", 2],
    ]);
  });

  it("leaves out premium categories", () => {
    const rows = [...many(1, "survival", null), ...many(1, "vip", null)];
    expect(worldGroupCandidates(rows, new Set(["vip"])).map((row) => row.category)).toEqual(["survival"]);
  });

  it("resolves the text address that old links use, encoded or not", () => {
    const rows = many(3, "survival", null);
    expect(findLegacyWorld(rows, new Set(), "قصص-النجاة")?.items).toHaveLength(3);
    expect(findLegacyWorld(rows, new Set(), encodeURIComponent("قصص-النجاة"))?.items).toHaveLength(3);
    expect(findLegacyWorld(rows, new Set(), "%E0%A4%A")).toBeNull();
  });
});
