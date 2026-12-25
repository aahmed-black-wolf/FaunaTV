import type { Locale } from "@/i18n/routing";
import { LOCALES, SITE_URL, localizedPath, xDefaultUrl } from "./site";

export type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export interface SitemapImage {
  loc: string;
  title?: string | null;
  caption?: string | null;
}

export interface SitemapEntry {
  path: string;
  lastModified?: string | Date | null;
  changeFrequency?: ChangeFrequency;
  priority?: number;
  alternates?: Partial<Record<Locale, string>>;
  images?: SitemapImage[];
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function encodePath(path: string): string {
  const [pathname, query] = splitQuery(path);
  const encoded = pathname
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return query ? `${encoded}?${query}` : encoded;
}

function splitQuery(path: string): [string, string | null] {
  const index = path.indexOf("?");
  return index === -1 ? [path, null] : [path.slice(0, index), path.slice(index + 1)];
}

export function sitemapUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${encodePath(path)}`;
}

function encodeAbsoluteUrl(url: string): string {
  const trimmed = url.trim();
  if (/%[0-9A-Fa-f]{2}/.test(trimmed)) return trimmed;
  try {
    return encodeURI(trimmed);
  } catch {
    return trimmed;
  }
}

export function xmlMediaUrl(url: string): string {
  return escapeXml(encodeAbsoluteUrl(url));
}

function isoDate(value: string | Date | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function imageXml(image: SitemapImage): string | null {
  const loc = image.loc?.trim();
  if (!loc) return null;
  const lines = [
    "    <image:image>",
    `      <image:loc>${escapeXml(encodeAbsoluteUrl(loc))}</image:loc>`,
  ];
  const title = image.title?.trim();
  if (title) lines.push(`      <image:title>${escapeXml(title)}</image:title>`);
  const caption = image.caption?.trim();
  if (caption) lines.push(`      <image:caption>${escapeXml(caption)}</image:caption>`);
  lines.push("    </image:image>");
  return lines.join("\n");
}

function entryXml(entry: SitemapEntry): string {
  const lines = ["  <url>", `    <loc>${escapeXml(sitemapUrl(entry.path))}</loc>`];

  const lastmod = isoDate(entry.lastModified);
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  if (entry.changeFrequency) lines.push(`    <changefreq>${entry.changeFrequency}</changefreq>`);
  if (entry.priority !== undefined) lines.push(`    <priority>${entry.priority}</priority>`);

  const alternates = entry.alternates;
  if (alternates) {
    for (const locale of LOCALES) {
      const path = alternates[locale];
      if (!path) continue;
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(sitemapUrl(path))}"/>`
      );
    }
    const xDefault = xDefaultUrl({ ar: alternates.ar, en: alternates.en });
    if (xDefault) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(sitemapUrl(xDefault))}"/>`
      );
    }
  }

  for (const image of entry.images ?? []) {
    const xml = imageXml(image);
    if (xml) lines.push(xml);
  }

  lines.push("  </url>");
  return lines.join("\n");
}

export function buildSitemap(entries: SitemapEntry[]): string {
  const seen = new Set<string>();
  const unique: SitemapEntry[] = [];
  for (const entry of entries) {
    const url = sitemapUrl(entry.path);
    if (seen.has(url)) continue;
    seen.add(url);
    unique.push(entry);
  }

  const hasImages = unique.some((entry) => entry.images?.some((image) => image.loc?.trim()));
  const namespaces = [
    'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    'xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    ...(hasImages ? ['xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'] : []),
  ].join("\n        ");

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    `<urlset ${namespaces}>\n` +
    unique.map(entryXml).join("\n") +
    "\n</urlset>\n"
  );
}

export function sitemapResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex",
    },
  });
}

export function sharedPathEntries(
  path: string,
  rest: Omit<SitemapEntry, "path" | "alternates"> = {}
): SitemapEntry[] {
  const alternates: Partial<Record<Locale, string>> = {
    ar: localizedPath(path, "ar"),
    en: localizedPath(path, "en"),
  };
  return LOCALES.map((locale) => ({ path: localizedPath(path, locale), alternates, ...rest }));
}

export function pairedEntries(
  ar: { path: string; rest?: Omit<SitemapEntry, "path" | "alternates"> } | null,
  en: { path: string; rest?: Omit<SitemapEntry, "path" | "alternates"> } | null,
  shared: Omit<SitemapEntry, "path" | "alternates"> = {}
): SitemapEntry[] {
  const alternates: Partial<Record<Locale, string>> = {};
  if (ar) alternates.ar = ar.path;
  if (en) alternates.en = en.path;

  const entries: SitemapEntry[] = [];
  if (ar) entries.push({ path: ar.path, alternates, ...shared, ...ar.rest });
  if (en) entries.push({ path: en.path, alternates, ...shared, ...en.rest });
  return entries;
}

export function groupByTranslation<T>(
  arRows: readonly T[],
  enRows: readonly T[],
  keyOf: (row: T) => string
): Array<{ ar: T | null; en: T | null }> {
  const groups = new Map<string, { ar: T | null; en: T | null }>();
  for (const row of arRows) {
    const key = keyOf(row);
    groups.set(key, { ar: row, en: groups.get(key)?.en ?? null });
  }
  for (const row of enRows) {
    const key = keyOf(row);
    const existing = groups.get(key);
    if (existing) existing.en = row;
    else groups.set(key, { ar: null, en: row });
  }
  return [...groups.values()];
}
