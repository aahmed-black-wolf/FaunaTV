const SUMMARY_MAX = 240;

/** The opening of a markdown text as one plain paragraph, cut at a sentence when one ends in time. */
export function summarize(text: string | null | undefined): string {
  if (!text) return "";
  const plain = text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_`~]|^-{3,}$/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= SUMMARY_MAX) return plain;

  const cut = plain.slice(0, SUMMARY_MAX);
  const sentenceEnd = Math.max(...[". ", "؟ ", "? ", "! "].map((mark) => cut.lastIndexOf(mark)));
  if (sentenceEnd > SUMMARY_MAX / 2) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
