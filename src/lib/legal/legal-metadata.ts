import type { Metadata } from "next";
import { getLegalDoc, legalPath } from "./registry";
import type { Locale } from "@/i18n/routing";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";

export function buildLegalMetadata(slug: string, locale: Locale): Metadata {
  const doc = getLegalDoc(slug);
  if (!doc) return {};

  const content = doc.content[locale];
  const path = legalPath(slug);
  const description = clampDescription(content.summary);

  return {
    title: content.title,
    description,
    keywords: [...content.keywords],
    alternates: {
      canonical: localizedPath(path, locale),
      languages: languageAlternates(path),
    },
    openGraph: {
      title: `${content.title} | ${SITE_NAME[locale]}`,
      description,
      url: localizedUrl(path, locale),
      type: "article",
      modifiedTime: doc.updated,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE_ALTERNATE[locale],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title: content.title, description, images: SOCIAL_IMAGES },
  };
}
