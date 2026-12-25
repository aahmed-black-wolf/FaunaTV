import { describe, expect, it } from "vitest";
import { buildFeed } from "@/lib/catalog/build-feed";
import { pickHeroLegends } from "@/lib/catalog/hero-legends";
import { legendCard } from "../fixtures";

const predators = Array.from({ length: 8 }, (_, i) =>
  legendCard({ id: `id-${i}`, slug: `legend-${i}`, category: "predators", is_featured: i % 2 === 0 })
);

describe("pickHeroLegends", () => {
  it("puts the hand-picked photos first and fills the rest with featured legends", () => {
    const tiger = legendCard({ id: "tiger", slug: "machli-tiger", is_featured: false });
    const ids = pickHeroLegends([...predators, tiger], new Set(), "ar").map((legend) => legend.id);
    expect(ids).toEqual(["tiger", "id-0", "id-2", "id-4", "id-6"]);
  });

  it("only offers the documentary when the legend has one", () => {
    const [first, second] = pickHeroLegends(predators, new Set(["id-0"]), "ar");
    expect(first.hasVideo).toBe(true);
    expect(second.hasVideo).toBe(false);
  });

  it("is the same for every visitor, so the first screen never changes after load", () => {
    const heroFor = (seed: number) => buildFeed(predators, [], [], [], "ar", seed).heroLegends;
    expect(heroFor(1)).toEqual(heroFor(987654));
  });
});
