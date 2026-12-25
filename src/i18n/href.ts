import type { Locale } from "./routing";

export function withLocale(path: string, locale: Locale): string {
  if (locale !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function splitLocalePrefix(pathname: string): { locale: Locale | null; path: string } {
  const match = /^\/(ar|en)(?=\/|$)/.exec(pathname);
  if (!match) return { locale: null, path: pathname || "/" };
  const rest = pathname.slice(match[0].length);
  return { locale: match[1] as Locale, path: rest === "" ? "/" : rest };
}

export function localizePathname(pathname: string, locale: Locale): string {
  return withLocale(splitLocalePrefix(pathname).path, locale);
}

const UNLOCALIZED_PREFIXES = ["/studio", "/api"];

export function localizeHref(href: string, locale: Locale): string {
  if (locale !== "en") return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const pathOnly = href.split(/[?#]/)[0];
  if (UNLOCALIZED_PREFIXES.some((p) => pathOnly === p || pathOnly.startsWith(`${p}/`))) {
    return href;
  }

  const { locale: existing, path } = splitLocalePrefix(pathOnly);
  if (existing) return href;
  return withLocale(path, locale) + href.slice(path.length);
}
