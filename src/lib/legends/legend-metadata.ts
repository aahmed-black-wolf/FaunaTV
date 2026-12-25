import type { Metadata } from "next";
import { localizeLegend } from "@/i18n/localize";
import { getLegendForMetadata } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";
import type { Locale } from "@/i18n/routing";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  describe,
} from "@/lib/seo/site";

const NOT_FOUND_TITLE = { ar: "الأسطورة غير موجودة", en: "Legend not found" } as const;

export function legendBasePath(category: string, slug: string): string {
  return `/${category === "ocean" ? "ocean" : "legend"}/${slug}`;
}

export async function buildLegendMetadata(
  slugOrId: string,
  locale: Locale
): Promise<Metadata> {
  const result = await safe(`legend ${slugOrId}`, () => getLegendForMetadata(slugOrId));
  if (result.error) return unavailableMetadata(locale);
  const data = result.data;

  if (!data) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[locale]} — ${SITE_NAME[locale]}` },
      robots: { index: false, follow: true },
    };
  }

  const legend = localizeLegend(data.legend, locale);
  const description = describe(locale, legend.quote, legend.desc_text, legend.title);
  const basePath = legendBasePath(legend.category, legend.slug);
  const image = legend.backdrop_image_url || legend.card_image_url;
  const title = `${legend.name} — ${SITE_NAME[locale]}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: localizedPath(basePath, locale),
      languages: languageAlternates(basePath),
    },
    openGraph: {
      title,
      description,
      url: localizedUrl(basePath, locale),
      type: "article",
      publishedTime: legend.created_at,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE_ALTERNATE[locale],
      images: image ? [{ url: image, alt: legend.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [{ url: image, alt: legend.name }] : undefined,
    },
  };
}
