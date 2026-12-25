import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorldScreen } from "@/components/worlds/world-screen";
import { WorldJsonLd } from "@/components/worlds/world-json-ld";
import { resolveWorld, getHomeFeed } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";
import { localizeWorld } from "@/i18n/localize";
import { resolveLocale } from "@/i18n/resolve-locale";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  describe,
} from "@/lib/seo/site";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

const NOT_FOUND_TITLE = { ar: "العالم غير موجود", en: "World not found" } as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, id } = await params;
  const locale = resolveLocale(localeParam);
  const result = await safe(`world ${id}`, () => resolveWorld(id));
  if (result.error) return unavailableMetadata(locale);
  const resolved = result.data;

  if (!resolved) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[locale]} — ${SITE_NAME[locale]}` },
      robots: { index: false, follow: true },
    };
  }

  const world = localizeWorld(resolved.row, locale);
  const basePath = `/world/${encodeURIComponent(resolved.id)}`;
  const title = `${world.name} — ${SITE_NAME[locale]}`;
  const description = describe(locale, `${world.name} — ${(await getTranslations({ locale }))("worldPage.description")}`);
  const image = world.cover_image_url;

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
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE_ALTERNATE[locale],
      images: image ? [{ url: image, alt: world.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [{ url: image, alt: world.name }] : undefined,
    },
  };
}

export default async function WorldPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale: localeParam, id } = await params;
  const locale = resolveLocale(localeParam);
  const [result, feedResult] = await Promise.all([
    safe(`world ${id}`, () => resolveWorld(id)),
    safe("world feed", getHomeFeed),
  ]);
  if (result.error || feedResult.error) return <ContentUnavailable locale={locale} />;
  const resolved = result.data;
  const feedData = feedResult.data;

  if (!resolved) notFound();

  return (
    <>
      <WorldJsonLd world={resolved.row} locale={locale} />
      <WorldScreen id={id} feed={feedData} />
    </>
  );
}
