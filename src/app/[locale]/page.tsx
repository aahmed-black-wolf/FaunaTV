import type { Metadata } from "next";
import { Home } from "@/components/home/home-screen";
import { EditorialIntro } from "@/components/home/editorial-intro";
import { HomeArticles } from "@/components/home/home-articles";
import { JsonLd } from "@/components/seo/json-ld";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";
import { getHomeFeed } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";
import { KNOWLEDGE_SECTIONS, ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import { resolveLocale } from "@/i18n/resolve-locale";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  if ((await safe("home feed", getHomeFeed)).error) return unavailableMetadata(locale);
  const title = `${SITE_NAME[locale]} | ${SITE_TAGLINE[locale]}`;
  const description = SITE_DESCRIPTION[locale];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: localizedPath("/", locale), languages: languageAlternates("/") },
    openGraph: {
      title,
      description,
      url: localizedUrl("/", locale),
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE_ALTERNATE[locale],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export const revalidate = 300;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  const feed = await safe("home feed", getHomeFeed);
  if (feed.error)
    return (
      <>
        <ContentUnavailable locale={locale} />
        <EditorialIntro locale={locale} />
      </>
    );

  const url = localizedUrl("/", locale);
  const homeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${SITE_NAME[locale]} | ${SITE_TAGLINE[locale]}`,
        description: SITE_DESCRIPTION[locale],
        inLanguage: locale,
        isPartOf: { "@id": websiteId(locale) },
        about: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        ...contentRights(locale),
        mainEntity: { "@id": `${url}#sections` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#sections`,
        name: SITE_NAME[locale],
        numberOfItems: KNOWLEDGE_SECTIONS.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: KNOWLEDGE_SECTIONS.map((section, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: section.name[locale],
          description: section.summary[locale],
          url: localizedUrl(section.path, locale),
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={homeGraph} />
      <Home feed={feed.data} locale={locale} articles={<HomeArticles locale={locale} />} />
    </>
  );
}
