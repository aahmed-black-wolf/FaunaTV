import type { Translator } from "@/i18n/types";
import type { LegendCategory, LegendWorldLink, VideoType, WorldRow } from "@/types/database";
import { videoThumbnail } from "./video-source";
import { hashSalt, seededPick, shuffleTail } from "@/lib/randomize";
import { toCard, legendHref, type ShelfCardData, type LegendCardRow } from "./card-projection";
import type { Locale } from "@/i18n/routing";
import { categoryLabel, videoTypeLabel } from "@/i18n/taxonomy";
import type { Category } from "@/lib/catalog/categories";
import { pickNullableText, pickText } from "@/i18n/pick";
import {
  bucketLegendsByWorld,
  slugifyWorldKey,
  worldGroupCandidates,
} from "./world-grouping";

type VideoLegendRef = {
  slug: string;
  name: string;
  name_en: string | null;
  category: LegendCategory;
  quote: string | null;
  quote_en: string | null;
  desc_text: string | null;
  desc_text_en: string | null;
  is_featured: boolean;
  is_premium: boolean;
  card_image_url: string;
  backdrop_image_url: string | null;
};

export type VideoWithLegend = {
  id: string;
  title: string;
  title_en: string | null;
  source_url: string | null;
  source_url_en: string | null;
  poster_url: string | null;
  poster_url_en: string | null;
  youtube_id: string | null;
  youtube_id_en: string | null;
  video_type: VideoType;
  created_at: string;
  legend_id: string | null;
  legends: VideoLegendRef | null;
};

export type CategoryBanner = {
  id: string;
  title: string;
  count: number;
  image: string;
  href: string;
};

export type DocumentaryFeature = {
  id: string;
  title: string;
  legendName: string;
  legendHref: string;
  image: string;
  badge: string;
  synopsis: string;
};

const RECENTLY_ADDED_LIMIT = 16;

const GROUP_ORDER = [
  "قصص النجاة",
  "أعماق المحيط",
  "المفترسات",
  "الطيور الجارحة",
  "آكلات الأعشاب",
  "الزواحف المفترسة",
  "عمالقة البرية",
  "الأحداث التاريخية",
  "بعثات بشرية",
  "معارك الحياة البرية",
  "أسود"
];

function groupRank(canonicalKey: string): number {
  const index = GROUP_ORDER.indexOf(canonicalKey);
  return index === -1 ? GROUP_ORDER.length : index;
}

export function toLocalizedCard(row: LegendCardRow, locale: Locale): LegendCardRow {
  return {
    ...row,
    name: pickText(locale, row.name, row.name_en),
    title: pickText(locale, row.title, row.title_en),
    sub_category: pickNullableText(locale, row.sub_category, row.sub_category_en),
    quote: pickNullableText(locale, row.quote, row.quote_en),
    badge: pickNullableText(locale, row.badge, row.badge_en),
    desc_text: pickNullableText(locale, row.desc_text, row.desc_text_en),
  };
}

function videoPoster(video: VideoWithLegend, locale: Locale): string {
  const useEnglish = locale === "en" && Boolean(video.source_url_en?.trim() || video.youtube_id_en);
  const url = useEnglish
    ? video.source_url_en || video.youtube_id_en
    : video.source_url || video.youtube_id;
  const override = useEnglish ? video.poster_url_en : video.poster_url;
  return (
    videoThumbnail(url, override) ??
    video.legends?.backdrop_image_url ??
    video.legends?.card_image_url ??
    ""
  );
}

function featuredFirst(rows: LegendCardRow[]): LegendCardRow[] {
  return [...rows].sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
}

function buildWorldGroups(rest: LegendCardRow[], locale: Locale, seed: number) {
  const groups = bucketLegendsByWorld(rest);

  return [...groups]
    .map(([key, items]) => {
      const representative = items[0];
      const title =
        pickNullableText(locale, representative.sub_category, representative.sub_category_en)?.trim() ||
        categoryLabel(locale, representative.category);
      return {
        id: slugifyWorldKey(key),
        key,
        title,
        items: shuffleTail(featuredFirst(items), (row) => row.is_featured, seed, hashSalt(key)),
      };
    })
    .sort((a, b) => groupRank(a.key) - groupRank(b.key));
}

function interleave(groups: LegendCardRow[][]): LegendCardRow[] {
  const result: LegendCardRow[] = [];
  const max = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < max; i++) {
    for (const group of groups) if (group[i]) result.push(group[i]);
  }
  return result;
}

export type WorldGroup = {
  id: string;
  title: string;
  items: ShelfCardData[];
};

export type HomeFeed = {
  legendaryIcons: ShelfCardData[];
  featuredDocumentary: DocumentaryFeature | null;
  mixedDiscover: ShelfCardData[];
  categoryBanners: CategoryBanner[];
  worldGroups: WorldGroup[];
  recentlyAdded: ShelfCardData[];
  documentaryShelf: ShelfCardData[];
  categorySections: CategorySection[];
};

export type CategorySection = {
  slug: string;
  title: string;
  description: string | null;
  href: string;
  items: ShelfCardData[];
};

export function buildFeed(
  legends: LegendCardRow[],
  videos: VideoWithLegend[],
  worlds: WorldRow[],
  legendWorlds: LegendWorldLink[],
  locale: Locale,
  seed: number,
  categories: Category[] = []
): HomeFeed {
  const premiumSlugs = new Set(
    categories.filter((c) => c.isPremiumByDefault && c.isActive).map((c) => c.slug)
  );
  const ordinary = legends.filter((legend) => !premiumSlugs.has(legend.category));

  const legendaryIcons = shuffleTail(
    featuredFirst(ordinary.filter((legend) => legend.category === "predators")),
    (legend) => legend.is_featured,
    seed,
    hashSalt("legendary-icons")
  ).map((row) => toCard(row, locale, categories));

  const rawWorldGroups = buildWorldGroups(worldGroupCandidates(legends, premiumSlugs), locale, seed);

  const mixedDiscover = interleave(rawWorldGroups.map((group) => group.items)).map((row) =>
    toCard(row, locale)
  );

  const worldsById = new Map(worlds.map((world) => [world.id, world] as const));
  const worldIdsByLegend = new Map<string, string[]>();
  for (const link of legendWorlds) {
    const list = worldIdsByLegend.get(link.legend_id);
    if (list) list.push(link.world_id);
    else worldIdsByLegend.set(link.legend_id, [link.world_id]);
  }

  const explicitBuckets = new Map<string, LegendCardRow[]>();
  for (const legend of legends) {
    const worldIds = worldIdsByLegend.get(legend.id);
    if (!worldIds) continue;
    for (const worldId of worldIds) {
      if (!worldsById.has(worldId)) continue;
      const bucket = explicitBuckets.get(worldId);
      if (bucket) bucket.push(legend);
      else explicitBuckets.set(worldId, [legend]);
    }
  }

  const explicitWorldGroups: WorldGroup[] = [];
  const explicitCategoryBanners: CategoryBanner[] = [];
  for (const world of worlds) {
    const items = explicitBuckets.get(world.id);
    if (!items || items.length === 0) continue;
    const worldTitle = pickText(locale, world.name, world.name_en);
    const orderedItems = shuffleTail(
      featuredFirst(items),
      (row) => row.is_featured,
      seed,
      hashSalt(world.id)
    );
    explicitWorldGroups.push({
      id: world.id,
      title: worldTitle,
      items: orderedItems.map((row) => toCard(row, locale)),
    });
    explicitCategoryBanners.push({
      id: world.id,
      title: worldTitle,
      count: items.length,
      image: world.cover_image_url || items[0].card_image_url,
      href: `/world/${world.id}`,
    });
  }

  const worldGroups: WorldGroup[] = [
    ...rawWorldGroups.map((group) => ({
      id: group.id,
      title: group.title,
      items: group.items.map((row) => toCard(row, locale)),
    })),
    ...explicitWorldGroups,
  ];

  const categoryBanners: CategoryBanner[] = [
    ...rawWorldGroups.map((group) => {
      const representative = group.items[0];
      return {
        id: group.id,
        title: group.title,
        count: group.items.length,
        image: representative.card_image_url,
        href: `/world/${group.id}`,
      };
    }),
    ...explicitCategoryBanners,
  ];

  const recentlyAdded = [...legends]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, RECENTLY_ADDED_LIMIT)
    .map((row) => toCard(row, locale));

  const documentedVideos = videos.filter((video) => video.legends);
  const featuredCandidates = documentedVideos.filter((video) => video.legends!.is_featured);
  const featuredVideo =
    seededPick(featuredCandidates, seed, hashSalt("featured-documentary")) ??
    [...documentedVideos].sort((a, b) => b.created_at.localeCompare(a.created_at))[0] ??
    null;

  const featuredDocumentary: DocumentaryFeature | null = featuredVideo
    ? {
        id: featuredVideo.id,
        title: pickText(locale, featuredVideo.title, featuredVideo.title_en),
        legendName: pickText(locale, featuredVideo.legends!.name, featuredVideo.legends!.name_en),
        legendHref: legendHref({
          category: featuredVideo.legends!.category,
          slug: featuredVideo.legends!.slug,
        }),
        image: videoPoster(featuredVideo, locale),
        badge: videoTypeLabel(locale, featuredVideo.video_type),
        synopsis:
          pickNullableText(locale, featuredVideo.legends!.quote, featuredVideo.legends!.quote_en) ||
          pickNullableText(locale, featuredVideo.legends!.desc_text, featuredVideo.legends!.desc_text_en) ||
          "",
      }
    : null;

  const documentaryShelf: ShelfCardData[] = shuffleTail(
    documentedVideos.filter((video) => video.id !== featuredVideo?.id),
    (video) => video.legends!.is_featured,
    seed,
    hashSalt("documentary-shelf")
  )
    .map((video) => {
      const poster = videoPoster(video, locale);
      return {
        id: video.id,
        title: pickText(locale, video.title, video.title_en),
        subtitle: pickText(locale, video.legends!.name, video.legends!.name_en),
        badge: videoTypeLabel(locale, video.video_type),
        kicker: categoryLabel(locale, video.legends!.category),
        image: poster,
        backdrop: poster,
        href: legendHref({
          category: video.legends!.category,
          slug: video.legends!.slug,
        }),
        featured: false,
        isPremium: video.legends!.is_premium ?? false,
      };
    });

  const categorySections: CategorySection[] = categories
    .filter((category) => category.isPremiumByDefault && category.isActive)
    .map((category) => ({
      slug: category.slug,
      title: locale === "en" ? category.nameEn : category.nameAr,
      description: locale === "en" ? category.descriptionEn : category.descriptionAr,
      href: `/category/${category.slug}`,
      items: featuredFirst(
        legends.filter((legend) => legend.category === category.slug)
      ).map((row) => toCard(row, locale, categories)),
    }))
    .filter((section) => section.items.length > 0);

  return {
    legendaryIcons,
    featuredDocumentary,
    mixedDiscover,
    categoryBanners,
    worldGroups,
    recentlyAdded,
    documentaryShelf,
    categorySections,
  };
}

export function getSiteSections(feed: HomeFeed, t: Translator): { id: string; title: string }[] {
  const items: { id: string; title: string }[] = [];
  if (feed.legendaryIcons.length > 0) items.push({ id: "legends", title: t("nav.legends") });
  if (feed.mixedDiscover.length > 0) items.push({ id: "discover", title: t("nav.discover") });
  if (feed.categoryBanners.length > 0) items.push({ id: "worlds", title: t("nav.worlds") });
  if (feed.documentaryShelf.length > 0) items.push({ id: "documentaries", title: t("nav.documentaries") });
  items.push({ id: "knowledge", title: t("nav.knowledge") });
  return items;
}

export type RawFeed = {
  legends: LegendCardRow[];
  videos: VideoWithLegend[];
  worlds: WorldRow[];
  legendWorlds: LegendWorldLink[];
  categories: Category[];
};
