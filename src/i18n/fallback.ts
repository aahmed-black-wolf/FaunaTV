import type { Locale } from "./routing";

function hasText(value: string | null | undefined): boolean {
  return Boolean(value && value.trim().length > 0);
}

export function isFallingBack(locale: Locale, en: string | null | undefined): boolean {
  return locale === "en" && !hasText(en);
}
