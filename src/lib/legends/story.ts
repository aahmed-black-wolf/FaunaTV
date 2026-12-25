import type { StoryChapterRow } from "@/types/database";

export type StorySection = { id: string; title: string | null; body: string };
export type StoryChapter = { row: StoryChapterRow; id: string; sections: StorySection[] };
export type StoryLink = { id: string; title: string };

const WORDS_PER_MINUTE = 200;
const MIN_LINKS = 2;

const MARKDOWN_HEADING = /^#{1,6}\s+(.+?)\s*#*$/;
/** Editors often write a heading as a line that is bold from end to end, after an emoji. */
const BOLD_LINE = /^[^\p{L}\p{N}*]*\*\*([^*]+)\*\*[\s:：]*$/u;
/** Drawn between headings by editors. The headings already separate the parts. */
const RULE = /^\s*([-*_])(?:\s*\1){2,}\s*$/;
const DECORATION = /^[^\p{L}\p{N}«“"'(]+|[\s:：*]+$/gu;

function headingOf(line: string): string | null {
  const match = MARKDOWN_HEADING.exec(line.trim()) ?? BOLD_LINE.exec(line.trim());
  return match?.[1].replace(DECORATION, "") || null;
}

/** Splits a chapter at its headings, so each can be styled and linked to. */
export function splitSections(content: string, chapterId: string): StorySection[] {
  const sections: { title: string | null; lines: string[] }[] = [{ title: null, lines: [] }];
  for (const line of content.split(/\r?\n/)) {
    if (RULE.test(line)) continue;
    const title = headingOf(line);
    if (title) sections.push({ title, lines: [] });
    else sections[sections.length - 1].lines.push(line);
  }
  return sections
    .map(({ title, lines }, index) => ({
      id: `${chapterId}-${index}`,
      title,
      body: lines.join("\n").trim(),
    }))
    .filter(({ title, body }) => title || body);
}

export function buildStory(rows: StoryChapterRow[]): StoryChapter[] {
  return rows.map((row, index) => {
    const id = `chapter-${index + 1}`;
    return { row, id, sections: splitSections(row.content, id) };
  });
}

/** The chapters, or the headings inside the only chapter. Empty when there is nothing to jump between. */
export function storyLinks(chapters: StoryChapter[]): StoryLink[] {
  const links =
    chapters.length > 1
      ? chapters.map(({ id, row }) => ({ id, title: row.title }))
      : chapters.flatMap(({ sections }) =>
          sections.flatMap(({ id, title }) => (title ? [{ id, title }] : []))
        );
  return links.length >= MIN_LINKS ? links : [];
}

export function readingMinutes(texts: (string | null)[]): number {
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
