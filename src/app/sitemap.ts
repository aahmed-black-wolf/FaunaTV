import type { MetadataRoute } from "next";
import {
  LOCALES,
  absoluteUrl,
  clampDescription,
  localizedPath,
  xDefaultUrl,
} from "@/lib/seo/site";
import { legendBasePath } from "@/lib/legends/legend-metadata";
import { escapeXml, xmlMediaUrl } from "@/lib/seo/sitemap-xml";
import { OCEAN_CATEGORY_SLUG } from "@/lib/ocean/marine";
import { DOCUMENTS, legalPath } from "@/lib/legal/registry";
import { getHomeFeed } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";
import { holdBriefly } from "@/lib/cache/hold-briefly";
import { bucketLegendsByWorld, slugifyWorldKey, worldGroupCandidates } from "@/lib/catalog/world-grouping";
import type { Locale } from "@/i18n/routing";
import { ARTICLE_SECTIONS, postPath, type ContentKind } from "@/lib/articles/sections";
import { getAllPublished, getPublishedTagSlugs } from "@/lib/db/articles";
import {
  animalPath,
  animalsIndexPath,
  comparePath,
  compareIndexPath,
  getAllPublishedAnimalSlugs,
  getAllPublishedComparisonSlugs,
  type SitemapEntityRow,
} from "@/lib/db/knowledge";

export const revalidate = 3600;

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "alternates">;

function encodePath(path: string): string {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function urlFor(path: string): string {
  return escapeXml(absoluteUrl(encodePath(path)));
}

function alternatesFor(path: string): Record<string, string> {
  const ar = urlFor(path);
  const en = urlFor(localizedPath(path, "en"));
  return { ar, en, "x-default": xDefaultUrl({ ar, en })! };
}

function localizedEntries(path: string, rest: Entry): MetadataRoute.Sitemap {
  const languages = alternatesFor(path);
  return LOCALES.map((locale) => ({
    url: urlFor(localizedPath(path, locale)),
    alternates: { languages },
    ...rest,
  }));
}

function pairEntries(
  ar: Side,
  en: Side,
  rest: Entry
): MetadataRoute.Sitemap {
  const arPath = ar?.path ?? null;
  const enPath = en?.path ?? null;
  const entries: MetadataRoute.Sitemap = [];
  if (arPath) {
    const arUrl = urlFor(arPath);
    const enUrl = enPath ? urlFor(enPath) : arUrl;
    entries.push({
      url: arUrl,
      alternates: {
        languages: { ar: arUrl, en: enUrl, "x-default": xDefaultUrl({ ar: arUrl, en: enPath ? enUrl : undefined })! },
      },
      ...rest,
      ...imagesOf(ar),
    });
  }
  if (enPath) {
    const enUrl = urlFor(enPath);
    const arUrl = arPath ? urlFor(arPath) : enUrl;
    entries.push({
      url: enUrl,
      alternates: {
        languages: { ar: arUrl, en: enUrl, "x-default": xDefaultUrl({ ar: arPath ? arUrl : undefined, en: enUrl })! },
      },
      ...rest,
      ...imagesOf(en),
    });
  }
  return entries;
}

type Side = { path: string; image?: string | null } | null;

function imagesOf(side: Side): { images?: string[] } {
  const loc = side?.image?.trim();
  return loc ? { images: [xmlMediaUrl(loc)] } : {};
}

type BlogRow = {
  slug: string;
  updated_at: string;
  published_at: string | null;
  content_kind: ContentKind;
  translation_group_id: string;
  image: { loc: string } | null;
};

function blogContentRoutes(
  arRows: BlogRow[],
  enRows: BlogRow[],
  kind: ContentKind,
  rest: Entry
): MetadataRoute.Sitemap {
  const groups = new Map<string, { ar: BlogRow | null; en: BlogRow | null }>();
  const merge = (row: BlogRow, locale: "ar" | "en") => {
    if (row.content_kind !== kind) return;
    const group = groups.get(row.translation_group_id) ?? { ar: null, en: null };
    group[locale] = row;
    groups.set(row.translation_group_id, group);
  };
  for (const row of arRows) merge(row, "ar");
  for (const row of enRows) merge(row, "en");

  const routes: MetadataRoute.Sitemap = [];
  for (const { ar, en } of groups.values()) {
    const pick = ar ?? en;
    if (!pick) continue;
    routes.push(
      ...pairEntries(
        ar ? { path: postPath("ar", kind, ar.slug), image: ar.image?.loc } : null,
        en ? { path: postPath("en", kind, en.slug), image: en.image?.loc } : null,
        { lastModified: pick.updated_at, ...rest }
      )
    );
  }
  return routes;
}

function idPairedRoutes(
  arRows: SitemapEntityRow[],
  enRows: SitemapEntityRow[],
  pathFor: (locale: Locale, slug: string) => string,
  rest: Entry
): MetadataRoute.Sitemap {
  const arById = new Map(arRows.map((row) => [row.id, row]));
  const enById = new Map(enRows.map((row) => [row.id, row]));

  const routes: MetadataRoute.Sitemap = [];
  for (const en of enRows) {
    const ar = arById.get(en.id);
    routes.push(
      ...pairEntries(
        ar ? { path: pathFor("ar", ar.slug), image: ar.image?.loc } : null,
        { path: pathFor("en", en.slug), image: en.image?.loc },
        { lastModified: en.updated_at, ...rest }
      )
    );
  }
  for (const ar of arRows) {
    if (enById.has(ar.id)) continue;
    routes.push(
      ...pairEntries({ path: pathFor("ar", ar.slug), image: ar.image?.loc }, null, {
        lastModified: ar.updated_at,
        ...rest,
      })
    );
  }
  return routes;
}

type LegendRow = {
  id: string;
  slug: string;
  name: string | null;
  name_en: string | null;
  category: string;
  created_at: string | null;
  card_image_url: string | null;
  backdrop_image_url: string | null;
  desc_text: string | null;
  desc_text_en: string | null;
  is_premium: boolean | null;
};

type LegendVideoRow = {
  legend_id: string;
  title: string | null;
  title_en: string | null;
  youtube_id: string | null;
  youtube_id_en: string | null;
  poster_url: string | null;
  poster_url_en: string | null;
};

function legendVideos(legend: LegendRow, videos: LegendVideoRow[], locale: (typeof LOCALES)[number]) {
  const arabic = locale === "ar";
  const pageTitle = (arabic ? legend.name : legend.name_en) ?? legend.name_en ?? legend.name;
  const description =
    (arabic ? legend.desc_text : legend.desc_text_en) ?? legend.desc_text_en ?? legend.desc_text;
  const fallbackThumbnail = legend.card_image_url ?? legend.backdrop_image_url;
  if (!pageTitle || !description) return undefined;

  const seen = new Set<string>();
  const entries = [];
  for (const video of videos) {
    const id = (arabic ? video.youtube_id : video.youtube_id_en ?? video.youtube_id)?.trim();
    if (!id || seen.has(id)) continue;
    const thumbnail = (
      (arabic ? video.poster_url : video.poster_url_en ?? video.poster_url) ?? fallbackThumbnail
    )?.trim();
    if (!thumbnail) continue;
    seen.add(id);
    entries.push({
      title: escapeXml((arabic ? video.title : video.title_en ?? video.title)?.trim() || pageTitle),
      description: escapeXml(clampDescription(description, 2048)),
      thumbnail_loc: xmlMediaUrl(thumbnail),
      player_loc: xmlMediaUrl(`https://www.youtube.com/embed/${encodeURIComponent(id)}`),
      family_friendly: "yes" as const,
      requires_subscription: legend.is_premium ? ("yes" as const) : ("no" as const),
      publication_date: legend.created_at ?? undefined,
    });
  }
  return entries.length ? entries : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const feedResult = await safe("sitemap feed", getHomeFeed);
  const feed = feedResult.data;
  const legends = (feed?.legends ?? []) as LegendRow[];
  const worlds = feed?.worlds ?? [];
  const categories = feed?.categories ?? [];

  const legendCounts: Record<string, number> = {};
  for (const legend of legends) {
    legendCounts[legend.category] = (legendCounts[legend.category] ?? 0) + 1;
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    ...localizedEntries("/", { changeFrequency: "daily", priority: 1 }),
    ...localizedEntries(animalsIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/blog", { changeFrequency: "daily", priority: 0.9 }),
    ...localizedEntries(compareIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/events", { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/legends", { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/extinct", { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/endangered", { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/ocean", { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/about", { changeFrequency: "yearly", priority: 0.5 }),
    ...localizedEntries("/contact", { changeFrequency: "yearly", priority: 0.5 }),
  ];

  const legalRoutes: MetadataRoute.Sitemap = [
    ...localizedEntries("/legal", { changeFrequency: "monthly", priority: 0.6 }),
    ...DOCUMENTS.flatMap((doc) =>
      localizedEntries(legalPath(doc.slug), {
        lastModified: doc.updated,
        changeFrequency: "yearly",
        priority: 0.4,
      })
    ),
  ];

  const categoryRoutes = [
    ...categories
      .filter((category) => category.slug !== OCEAN_CATEGORY_SLUG)
      .filter((category) => (legendCounts[category.slug] ?? 0) > 0)
      .map((category) => `/category/${category.slug}`),
    ...(categories.some((category) => category.slug === OCEAN_CATEGORY_SLUG)
      ? [`/category/${OCEAN_CATEGORY_SLUG}`]
      : []),
  ].flatMap((path) =>
    localizedEntries(path, {
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  const videosByLegend = new Map<string, LegendVideoRow[]>();
  for (const video of (feed?.videos ?? []) as LegendVideoRow[]) {
    const bucket = videosByLegend.get(video.legend_id);
    if (bucket) bucket.push(video);
    else videosByLegend.set(video.legend_id, [video]);
  }

  const legendRoutes = legends.flatMap((row) => {
    const images = [row.card_image_url, row.backdrop_image_url]
      .map((url) => url?.trim())
      .filter((url): url is string => Boolean(url))
      .map(xmlMediaUrl);

    const path = legendBasePath(row.category, row.slug);
    const rowVideos = videosByLegend.get(row.id) ?? [];
    const languages = alternatesFor(path);

    return LOCALES.map((locale) => ({
      url: urlFor(localizedPath(path, locale)),
      alternates: { languages },
      lastModified: row.created_at ?? undefined,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [...new Set(images)],
      videos: legendVideos(row, rowVideos, locale),
    }));
  });

  const worldRoutes = worlds.flatMap((world) =>
    localizedEntries(`/world/${world.id}`, {
      lastModified: world.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const premiumSlugs = new Set(
    categories.filter((c) => c.isPremiumByDefault && c.isActive).map((c) => c.slug)
  );
  const legacyWorlds = bucketLegendsByWorld(worldGroupCandidates(feed?.legends ?? [], premiumSlugs));
  const legacyWorldRoutes = [...legacyWorlds].flatMap(([key, items]) =>
    localizedEntries(`/world/${slugifyWorldKey(key)}`, {
      lastModified: items[0]?.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const corpora = await Promise.all([
    safe("sitemap blog ar", () => getAllPublished("ar")),
    safe("sitemap blog en", () => getAllPublished("en")),
    safe("sitemap animals ar", () => getAllPublishedAnimalSlugs("ar")),
    safe("sitemap animals en", () => getAllPublishedAnimalSlugs("en")),
    safe("sitemap comparisons ar", () => getAllPublishedComparisonSlugs("ar")),
    safe("sitemap comparisons en", () => getAllPublishedComparisonSlugs("en")),
    safe("sitemap tags ar", () => getPublishedTagSlugs("ar")),
    safe("sitemap tags en", () => getPublishedTagSlugs("en")),
  ]);
  const [blogAr, blogEn, animalsAr, animalsEn, comparisonAr, comparisonEn, tagsAr, tagsEn] = [
    corpora[0].data ?? [],
    corpora[1].data ?? [],
    corpora[2].data ?? [],
    corpora[3].data ?? [],
    corpora[4].data ?? [],
    corpora[5].data ?? [],
    corpora[6].data ?? [],
    corpora[7].data ?? [],
  ];

  if (feedResult.error || corpora.some((result) => result.error)) await holdBriefly();

  const tagSlugs = [...new Set([...tagsAr, ...tagsEn])].sort();
  const tagRoutes = tagSlugs.flatMap((slug) =>
    pairEntries(
      tagsAr.includes(slug) ? { path: `/blog/tag/${slug}` } : null,
      tagsEn.includes(slug) ? { path: localizedPath(`/blog/tag/${slug}`, "en") } : null,
      { changeFrequency: "weekly", priority: 0.6 }
    )
  );

  return [
    ...staticRoutes,
    ...legalRoutes,
    ...categoryRoutes,
    ...legendRoutes,
    ...worldRoutes,
    ...legacyWorldRoutes,
    ...(Object.keys(ARTICLE_SECTIONS) as ContentKind[]).flatMap((kind) =>
      blogContentRoutes(blogAr, blogEn, kind, { changeFrequency: "weekly", priority: 0.8 })
    ),
    ...idPairedRoutes(animalsAr, animalsEn, animalPath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...idPairedRoutes(comparisonAr, comparisonEn, comparePath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...tagRoutes,
  ];
}