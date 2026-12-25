const COLUMNS = 3;

/**
 * Which cards of a three-column grid take two columns, so its last row is never left half empty.
 * The second one closes the second row, on the opposite side from the first.
 */
export function wideCards(count: number): number[] {
  const missing = (COLUMNS - (count % COLUMNS)) % COLUMNS;
  if (missing === 0) return [];
  if (missing === 1) return [0];
  return count >= 4 ? [0, 3] : [];
}
