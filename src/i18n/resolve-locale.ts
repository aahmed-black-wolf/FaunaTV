import "server-only";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "./routing";

/**
 * Narrows the `[locale]` param and registers it with next-intl. Every page, layout and
 * `generateMetadata` must call this first: without it next-intl reads the request headers,
 * and the page stops being statically cached.
 */
export function resolveLocale(param: string | undefined): Locale {
  const locale = hasLocale(routing.locales, param) ? param : routing.defaultLocale;
  setRequestLocale(locale);
  return locale;
}
