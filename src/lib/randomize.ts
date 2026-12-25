export const SERVER_SEED = 1;

function mulberry32(seed: number): () => number {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSalt(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (Math.imul(31, hash) + input.charCodeAt(i)) | 0;
  }
  return hash;
}

export function seededShuffle<T>(items: T[], seed: number, salt = 0): T[] {
  const rng = mulberry32(seed + salt);
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function shuffleTail<T>(
  items: T[],
  isPinned: (item: T) => boolean,
  seed: number,
  salt = 0
): T[] {
  const pinned = items.filter(isPinned);
  const rest = items.filter((item) => !isPinned(item));
  return [...pinned, ...seededShuffle(rest, seed, salt)];
}

export function seededPick<T>(items: T[], seed: number, salt = 0): T | null {
  if (items.length === 0) return null;
  const rng = mulberry32(seed + salt);
  return items[Math.floor(rng() * items.length)];
}
