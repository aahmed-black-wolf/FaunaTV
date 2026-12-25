import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryScreen } from "@/components/categories/category-screen";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { PageShell } from "@/components/layout/page-shell";
import { OceanArchiveScreen } from "@/components/ocean/ocean-archive-screen";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getCategories,
  getCategoryStrict,
  getHomeFeed,
  getLegendsInCategory,
} from "@/lib/catalog/catalog-queries";
import { getOceanWorld } from "@/lib/ocean/content";
import { OCEAN_CATEGORY_SLUG } from "@/lib/ocean/marine";
import { animalPath, comparePath } from "@/lib/db/knowledge";
import { postPath } from "@/lib/articles/sections";
import { collectionPageGraph } from "@/lib/seo/structured-data";
import { categoryName, categoryDescription } from "@/lib/catalog/categories";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";
import { toCard } from "@/lib/catalog/card-projection";
import { resolveLocale } from "@/i18n/resolve-locale";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  describe,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

const NOT_FOUND_TITLE = { ar: "القسم غير موجود", en: "Section not found" } as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const categoryResult = await safe(`category ${slug}`, () => getCategoryStrict(slug));
  if (categoryResult.error) return unavailableMetadata(locale);
  const category = categoryResult.data;

  if (!category) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[locale]} — ${SITE_NAME[locale]}` },
      robots: { index: false, follow: true },
    };
  }

  const name = categoryName(category, locale);
  const basePath = `/category/${category.slug}`;
  const title = `${name} — ${SITE_NAME[locale]}`;
  const description = describe(locale, categoryDescription(category, locale) ?? name);

  const isOcean = category.slug === OCEAN_CATEGORY_SLUG;
  const itemsResult = isOcean
    ? null
    : await safe(`category legends ${category.slug}`, () => getLegendsInCategory(category.slug));
  if (itemsResult?.error) return unavailableMetadata(locale);
  const items = itemsResult ? itemsResult.data : null;
  const isEmpty = items !== null && items.length === 0;

  return {
    title: { absolute: title },
    description,
    robots: isEmpty
      ? { index: false, follow: true }
      : { index: true, follow: true },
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
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);

  const [categoryResult, categories] = await Promise.all([
    safe(`category ${slug}`, () => getCategoryStrict(slug)),
    getCategories(),
  ]);
  if (categoryResult.error) return <ContentUnavailable locale={locale} />;
  const category = categoryResult.data;

  if (!category) notFound();

  const name = categoryName(category, locale);

  const chrome = await getChromeNav(locale);

  if (category.slug === OCEAN_CATEGORY_SLUG) {
    const feedResult = await safe("category feed", getHomeFeed);
    if (feedResult.error) return <ContentUnavailable locale={locale} />;
    const world = await getOceanWorld(locale, feedResult.data, {
      articles: 10,
      events: 10,
      extinct: 6,
      endangered: 6,
    });

    const oceanJsonLd = collectionPageGraph({
      locale,
      path: `/category/${category.slug}`,
      name,
      description: describe(locale, categoryDescription(category, locale) ?? name),
      trail: [{ name }],
      items: [
        ...world.legends.map((item) => ({
          name: item.title,
          path: localizedPath(item.href, locale),
          image: item.image,
        })),
        ...world.species.map((item) => ({
          name: item.name,
          path: animalPath(locale, item.slug),
          image: item.image,
        })),
        ...world.duels.map((item) => ({
          name: item.title,
          path: comparePath(locale, item.slug),
          image: null,
        })),
        ...[...world.events, ...world.extinct, ...world.endangered, ...world.articles].map(
          (post) => ({
            name: post.title,
            path: postPath(locale, post.content_kind, post.slug),
            image: post.media?.public_url ?? null,
          })
        ),
      ],
    });

    return (
      <PageShell chrome={chrome}>
        <JsonLd data={oceanJsonLd} />
        <OceanArchiveScreen
          name={name}
          description={categoryDescription(category, locale)}
          world={world}
          locale={locale}
        />
      </PageShell>
    );
  }

  const rowsResult = await safe(`category legends ${category.slug}`, () =>
    getLegendsInCategory(category.slug)
  );
  if (rowsResult.error) return <ContentUnavailable locale={locale} />;
  const items = rowsResult.data.map((row) => toCard(row, locale, categories));

  const jsonLd = collectionPageGraph({
    locale,
    path: `/category/${category.slug}`,
    name,
    description: describe(locale, categoryDescription(category, locale) ?? name),
    trail: [{ name }],
    items: items.map((item) => ({
      name: item.title,
      path: localizedPath(item.href, locale),
      image: item.image,
    })),
  });

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={jsonLd} />
      <CategoryScreen
        name={name}
        description={categoryDescription(category, locale)}
        items={items}
      />
    </PageShell>
  );
}
