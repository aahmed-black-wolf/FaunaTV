export type LocalizationStatus = "complete" | "partial" | "none";

export type FieldPair = readonly [arValue: unknown, enValue: unknown];

/** Pairs each Arabic field with its `_en` counterpart. */
export function localizedPairs(row: object, fields: readonly string[]): FieldPair[] {
  const values = row as Record<string, unknown>;
  return fields.map((field) => [values[field], values[`${field}_en`]]);
}

function isFilled(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return Boolean(value);
}

export function getLocalizationCounts(pairs: readonly FieldPair[]): {
  filled: number;
  applicable: number;
} {
  const applicable = pairs.filter(([ar]) => isFilled(ar));
  const filled = applicable.filter(([, en]) => isFilled(en)).length;
  return { filled, applicable: applicable.length };
}

export function getLocalizationStatus(
  pairs: readonly FieldPair[]
): LocalizationStatus {
  const { filled, applicable } = getLocalizationCounts(pairs);
  if (applicable === 0 || filled === 0) return "none";
  if (filled === applicable) return "complete";
  return "partial";
}

export function sumLocalizationCounts(
  perRowPairs: readonly (readonly FieldPair[])[]
): { filled: number; total: number } {
  return perRowPairs.reduce(
    (acc, pairs) => {
      const { filled, applicable } = getLocalizationCounts(pairs);
      return { filled: acc.filled + filled, total: acc.total + applicable };
    },
    { filled: 0, total: 0 }
  );
}
