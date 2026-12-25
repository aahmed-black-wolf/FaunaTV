const ARABIC_DIACRITICS = /[ؐ-ًؚ-ٟۖ-ٰۭ]/g;
const TATWEEL = /ـ/g;

export function normalizeText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(ARABIC_DIACRITICS, "")
    .replace(TATWEEL, "")
    .replace(/[آأإٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function humanizeSlug(slug: string): string {
  return normalizeText(slug.replace(/[-_]+/g, " "));
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  let prevRow = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j - 1] + 1, prevRow[j] + 1, prevRow[j - 1] + cost);
    }
    prevRow = row;
  }
  return prevRow[b.length];
}

function tokenSimilarity(query: string, candidate: string): number {
  if (!query || !candidate) return 0;
  if (query === candidate) return 1;
  if (candidate.startsWith(query)) return 0.92;
  if (candidate.includes(query) || query.includes(candidate)) return 0.8;

  const maxLen = Math.max(query.length, candidate.length);
  const allowedDistance = maxLen <= 4 ? 1 : maxLen <= 7 ? 2 : 3;
  const distance = levenshtein(query, candidate);
  if (distance <= allowedDistance) return 0.55 * (1 - distance / (maxLen + 1));

  return 0;
}

function fieldScore(queryTokens: string[], field: string): number {
  if (!field || queryTokens.length === 0) return 0;

  const queryPhrase = queryTokens.join(" ");
  let score = field.includes(queryPhrase) ? 1.4 : 0;

  const fieldTokens = field.split(" ").filter(Boolean);
  for (const queryToken of queryTokens) {
    let best = 0;
    for (const fieldToken of fieldTokens) {
      best = Math.max(best, tokenSimilarity(queryToken, fieldToken));
    }
    score += best;
  }

  return score / queryTokens.length;
}

export type WeightedField = { text: string; weight: number };

export function matchScore(rawQuery: string, fields: WeightedField[]): number {
  const query = normalizeText(rawQuery);
  if (!query) return 0;
  const queryTokens = query.split(" ").filter(Boolean);

  let total = 0;
  for (const field of fields) {
    if (!field.text) continue;
    total += fieldScore(queryTokens, normalizeText(field.text)) * field.weight;
  }
  return total;
}
