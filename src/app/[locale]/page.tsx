import type { Metadata } from "next";
import { HomeScreen } from "@/components/home/home-screen";
import { EditorialIntro } from "@/components/home/editorial-intro";
import { JsonLd } from "@/components/seo/json-ld";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";
import { getHomeFeed } from "@/lib/catalog/catalog-queries";
import { getHomePage } from "@/lib/home/home-feed";
import { getLibraryRows } from "@/lib/home/library";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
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

  const [page, library, chrome] = await Promise.all([
    safe("home feed", () => getHomePage(locale)),
    getLibraryRows(locale),
    getChromeNav(locale),
  ]);
  if (page.error)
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
      <HomeScreen page={page.data} library={library} chrome={chrome} locale={locale} />
    </>
  );
}
