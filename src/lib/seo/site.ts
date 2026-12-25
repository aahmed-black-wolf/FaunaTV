import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";

function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url && process.env.NODE_ENV === "production") {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL environment variable is required in production. " +
        "This URL is used for canonical tags, OG images, sitemaps, and structured data."
    );
  }
  return (url ?? "http://localhost:3000").replace(/\/+$/, "");
}

export const SITE_URL = getSiteUrl();

export const SITE_NAME = {
  ar: "فاونا تيفي",
  en: "FaunaTV",
} as const;

export const SITE_TAGLINE = {
  ar: "أرشيف الأساطير البرية",
  en: "Wildlife Documentary Archive",
} as const;

export const SITE_DESCRIPTION = {
  ar: "فاونا تيفي منصة ثنائية اللغة (عربي/إنجليزي) للحياة البرية: موسوعة للحيوانات والأنواع، وأفلام وثائقية، وسير حيوانات بعينها عُرفت بالاسم، ومقارنات بين الأنواع، وملفات للحيوانات المهددة بالانقراض والمنقرضة، ومقالات موثّقة بمصادرها.",
  en: "FaunaTV is a bilingual (English/Arabic) wildlife platform: an animal and species encyclopedia, wildlife documentaries, biographies of individual named animals, species comparisons, endangered and extinct species files, and sourced long-form articles.",
} as const;

export const SITE_SHORT_DESCRIPTION = {
  ar: "منصة ثنائية اللغة للحياة البرية: موسوعة حيوانات وأنواع، أفلام وثائقية، أساطير برية، مقارنات، وأنواع مهددة ومنقرضة.",
  en: "A bilingual wildlife platform: animal and species encyclopedia, documentaries, wildlife legends, comparisons, and endangered and extinct species.",
} as const;

export const SITE_KEYWORDS = {
  ar: [
    "فاونا تيفي",
    "الحياة البرية",
    "أفلام وثائقية عن الحيوانات",
    "معلومات عن الحيوانات",
    "موسوعة الحيوانات",
    "حيوانات مفترسة",
    "أساطير برية",
    "حيوانات مهددة بالانقراض",
    "حيوانات منقرضة",
    "مقارنة بين الحيوانات",
  ],
  en: [
    "FaunaTV",
    "wildlife",
    "wildlife documentaries",
    "animal documentaries",
    "animal encyclopedia",
    "animal facts",
    "predators",
    "wildlife legends",
    "endangered species",
    "extinct animals",
    "animal comparisons",
  ],
} as const;


export const LOCALES: readonly Locale[] = ["ar", "en"];

export const DEFAULT_LOCALE: Locale = "ar";

export function localizedPath(path: string, locale: Locale): string {
  if (locale !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function encodePathSegments(path: string): string {
  const queryAt = path.indexOf("?");
  const pathname = queryAt === -1 ? path : path.slice(0, queryAt);
  const query = queryAt === -1 ? "" : path.slice(queryAt);

  const encoded = pathname
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return encoded + query;
}

export function canonicalUrl(path: string): string {
  return absoluteUrl(encodePathSegments(path));
}

export function localizedUrl(path: string, locale: Locale): string {
  return absoluteUrl(localizedPath(path, locale));
}

export function xDefaultUrl(urls: { ar?: string; en?: string }): string | undefined {
  return urls.en ?? urls.ar;
}

export function languageAlternates(path: string): Record<string, string> {
  const ar = localizedUrl(path, "ar");
  const en = localizedUrl(path, "en");
  return { ar, en, "x-default": xDefaultUrl({ ar, en })! };
}

export function pairAlternates(urls: { ar?: string; en?: string }): Record<string, string> {
  const languages: Record<string, string> = {};
  if (urls.ar) languages.ar = urls.ar;
  if (urls.en) languages.en = urls.en;
  const fallback = xDefaultUrl(urls);
  if (fallback) languages["x-default"] = fallback;
  return languages;
}

export function readPageParam(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export function readStringParam(raw: string | string[] | undefined): string | undefined {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value && value.trim() ? value : undefined;
}

export function listingPath(
  path: string,
  query: Record<string, string | number | undefined> = {}
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === "") continue;
    params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

export const OG_LOCALE = { ar: "ar_AR", en: "en_US" } as const;

export const OG_LOCALE_ALTERNATE = { ar: OG_LOCALE.en, en: OG_LOCALE.ar } as const;

export interface SocialImage {
  url: string;
  alt?: string | null;
}

export const DEFAULT_SOCIAL_IMAGE: SocialImage = {
  url: `${SITE_URL}/opengraph-image.jpg`,
  alt: null,
};

export const SOCIAL_IMAGES = [
  { url: DEFAULT_SOCIAL_IMAGE.url, width: 1200, height: 630 },
];

export function openGraphFor(options: {
  locale: Locale;
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  images?: SocialImage[] | null;
  publishedTime?: string | null;
  modifiedTime?: string | null;
}) {
  const named = (options.images ?? []).filter((image) => Boolean(image?.url));
  const images = named.length ? named : [DEFAULT_SOCIAL_IMAGE];

  return {
    title: options.title,
    description: options.description,
    url: options.url,
    siteName: SITE_NAME[options.locale],
    type: options.type ?? "website",
    locale: OG_LOCALE[options.locale],
    alternateLocale: OG_LOCALE_ALTERNATE[options.locale],
    ...(images.length
      ? { images: images.map((image) => ({ url: image.url, alt: image.alt ?? undefined })) }
      : {}),
    ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
    ...(options.modifiedTime ? { modifiedTime: options.modifiedTime } : {}),
  };
}

export function twitterFor(options: {
  title: string;
  description: string;
  images?: SocialImage[] | null;
}) {
  const named = (options.images ?? []).filter((image) => Boolean(image?.url));
  const images = named.length ? named : [DEFAULT_SOCIAL_IMAGE];

  return {
    card: "summary_large_image" as const,
    title: options.title,
    description: options.description,
    ...(images.length
      ? { images: images.map((image) => ({ url: image.url, alt: image.alt ?? undefined })) }
      : {}),
  };
}

/** Metadata for a page that exists at the same path in both languages. */
export function pageMetadata(options: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const { locale, path, title, description } = options;
  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(path, locale),
      languages: languageAlternates(path),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[locale]}`,
      description,
      url: localizedUrl(path, locale),
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE_ALTERNATE[locale],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export function clampDescription(text: string, max = 160): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  const cut = normalized.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

export function describe(locale: Locale, ...candidates: (string | null | undefined)[]): string {
  for (const candidate of candidates) {
    const text = candidate?.trim();
    if (text) return clampDescription(text);
  }
  return clampDescription(SITE_SHORT_DESCRIPTION[locale]);
}
