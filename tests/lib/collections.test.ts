import { describe, expect, it } from "vitest";
import { wideCards } from "@/lib/collections/grid";
import { summarize } from "@/lib/collections/summary";

describe("wideCards", () => {
  it("fills the last row for every count it can", () => {
    for (let count = 2; count <= 40; count += 1) {
      expect((count + wideCards(count).length) % 3, `${count} cards`).toBe(0);
    }
  });

  it("leaves a single card, or none, at its normal width", () => {
    expect(wideCards(0)).toEqual([]);
    expect(wideCards(1)).toEqual([]);
  });
});

describe("summarize", () => {
  it("drops markdown and keeps short texts whole", () => {
    expect(summarize("## عنوان\n**نص** [رابط](https://x.y)")).toBe("عنوان نص رابط");
    expect(summarize(null)).toBe("");
  });

  it("ends long texts at a sentence, or at a word", () => {
    expect(summarize(`${"a".repeat(150)}. ${"b ".repeat(100)}`)).toBe(`${"a".repeat(150)}.`);
    expect(summarize("word ".repeat(100))).toMatch(/word…$/);
  });
});
