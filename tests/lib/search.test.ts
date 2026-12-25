import { describe, expect, it } from "vitest";
import { buildResults, groupTimelineTitles } from "@/lib/search/build-results";
import { matchScore, normalizeText } from "@/lib/search/search-match";
import { EMPTY_FEED, legendCard } from "../fixtures";

const legends = [
  legendCard({ id: "1", name: "سكارفيس", slug: "scarface" }),
  legendCard({ id: "2", name: "أنثى الفهد ماليكا", slug: "malaika", is_featured: true }),
];
const search = (query: string) =>
  buildResults(query, legends, EMPTY_FEED, groupTimelineTitles([]), "ar", "").map((r) => r.id);

describe("normalizeText", () => {
  it("treats Arabic spelling variants as the same letter", () => {
    expect(normalizeText("أُنثى الفَهْد")).toBe(normalizeText("انثي الفهد"));
    expect(normalizeText("مملكة")).toBe(normalizeText("مملكه"));
  });
});

describe("matchScore", () => {
  const score = (query: string) => matchScore(query, [{ text: "Scarface", weight: 1 }]);

  it("ranks an exact match over a prefix, and a prefix over a typo", () => {
    expect(score("scarface")).toBeGreaterThan(score("scarf"));
    expect(score("scarf")).toBeGreaterThan(score("scarfcae"));
    expect(score("scarfcae")).toBeGreaterThan(0);
  });

  it("gives nothing to an empty or unrelated query", () => {
    expect(score("  ")).toBe(0);
    expect(score("octopus")).toBe(0);
  });
});

describe("buildResults", () => {
  it("finds a legend by its Arabic name or its Latin slug", () => {
    expect(search("انثي الفهد")[0]).toBe("2");
    expect(search("scarface")[0]).toBe("1");
  });

  it("suggests featured legends before anything is typed", () => {
    expect(search("")).toEqual(["2"]);
  });
});
