import { describe, expect, it } from "vitest";
import { buildStory, readingMinutes, splitSections, storyLinks } from "@/lib/legends/story";
import type { StoryChapterRow } from "@/types/database";

const chapter = (title: string, content: string) => ({ title, content }) as StoryChapterRow;

describe("splitSections", () => {
  it("turns an emoji and bold line into a heading, without the emoji", () => {
    expect(splitSections("✨ **روعة الشكل**\nنص الفقرة.\n\n👁️ **العيون:**\nنص آخر.", "c")).toEqual([
      { id: "c-1", title: "روعة الشكل", body: "نص الفقرة." },
      { id: "c-2", title: "العيون", body: "نص آخر." },
    ]);
  });

  it("reads markdown headings and keeps the text before the first one", () => {
    expect(splitSections("Intro.\n\n## The hunt\nText.", "c")).toEqual([
      { id: "c-0", title: null, body: "Intro." },
      { id: "c-1", title: "The hunt", body: "Text." },
    ]);
  });

  it("drops the rules drawn between parts", () => {
    expect(splitSections("## A\nx\n\n---\n\n## B\ny\n***", "c").map((s) => s.body)).toEqual(["x", "y"]);
  });

  it("leaves bold words inside a sentence, and lists, alone", () => {
    const content = "**Cecil** was a lion.\n\n- **Weight**: 190 kg";
    expect(splitSections(content, "c")).toEqual([{ id: "c-0", title: null, body: content }]);
  });
});

describe("storyLinks", () => {
  it("lists chapters when there are several", () => {
    const story = buildStory([chapter("One", "a"), chapter("Two", "## Inner\nb")]);
    expect(storyLinks(story)).toEqual([
      { id: "chapter-1", title: "One" },
      { id: "chapter-2", title: "Two" },
    ]);
  });

  it("lists the headings of a single chapter, and nothing when there is only one", () => {
    expect(storyLinks(buildStory([chapter("One", "## A\nx\n## B\ny")])).map((l) => l.title)).toEqual(["A", "B"]);
    expect(storyLinks(buildStory([chapter("One", "## A\nx")]))).toEqual([]);
  });
});

it("never reports less than a minute of reading", () => {
  expect(readingMinutes([null, "short"])).toBe(1);
  expect(readingMinutes(["word ".repeat(1000)])).toBe(5);
});
