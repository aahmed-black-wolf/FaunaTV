import type { Locale } from "./routing";

function hasText(value: string | null | undefined): value is string {
  return Boolean(value && value.trim().length > 0);
}

export function pickText(
  locale: Locale,
  ar: string | null | undefined,
  en: string | null | undefined
): string {
  if (locale === "en" && hasText(en)) return en;
  return ar ?? "";
}

export function pickNullableText(
  locale: Locale,
  ar: string | null | undefined,
  en: string | null | undefined
): string | null {
  if (locale === "en" && hasText(en)) return en;
  return ar ?? null;
}

export function pickRecord<T extends Record<string, string>>(
  locale: Locale,
  ar: T | null | undefined,
  en: T | null | undefined
): T {
  if (locale === "en" && en && Object.keys(en).length > 0) return en;
  return ar ?? ({} as T);
}
