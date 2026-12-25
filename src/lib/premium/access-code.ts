import "server-only";

import { randomInt } from "node:crypto";

const ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const LENGTH = 10;

export function generateAccessCode(): string {
  let raw = "";
  for (let i = 0; i < LENGTH; i += 1) {
    raw += ALPHABET[randomInt(ALPHABET.length)];
  }
  return `${raw.slice(0, 5)}-${raw.slice(5)}`;
}

export function normaliseAccessCode(input: string): string | null {
  const cleaned = input
    .toUpperCase()
    .split("")
    .filter((character) => ALPHABET.includes(character))
    .join("");

  if (cleaned.length !== LENGTH) return null;
  return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
}
