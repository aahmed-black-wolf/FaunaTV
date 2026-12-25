import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import type { LegendVideoRow, WorldRow } from "@/types/database";
import * as repository from "@/lib/db/catalog";
import { FALLBACK_CATEGORIES, type Category } from "@/lib/catalog/categories";
import type { LegendExtras, RawLegendData } from "@/types/catalog";
import { findLegacyWorld } from "@/lib/catalog/world-grouping";
import { categoryLabel } from "@/i18n/taxonomy";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";
import { safeOr } from "@/lib/cache/safe";
import { publicDb } from "@/lib/supabase/public";

const CATALOG_CACHE = { revalidate: 3600, tags: [CACHE_TAGS.catalog] };

function catalogCached<Args extends unknown[], T>(
  key: string,
  read: (...args: Args) => Promise<T>
): (...args: Args) => Promise<T> {
  return cache(unstable_cache(read, ["catalog", key], CATALOG_CACHE));
}

const getLegend = catalogCached("legend", (slug: string) =>
  repository.fetchLegend(publicDb, slug)
);
const getLegendVideos = catalogCached("legend-videos", (id: string) =>
  repository.fetchLegendVideos(publicDb, id)
);
const getLegendWorld = catalogCached("legend-world", (id: string) =>
  repository.fetchLegendWorld(publicDb, id)
);
const getLegendExtras = catalogCached("legend-extras", (id: string, category: string) =>
  repository.fetchLegendExtras(publicDb, id, category)
);
const getWorld = catalogCached("world", (id: string) => repository.fetchWorld(publicDb, id));
const getActiveCategories = catalogCached("categories", () =>
  repository.fetchActiveCategories(publicDb)
);

export const getHomeFeed = catalogCached("home-feed", () => repository.fetchRawFeed(publicDb));

export const getLegendsInCategory = catalogCached("category-legends", (slug: string) =>
  repository.fetchLegendsInCategory(publicDb, slug)
);

export function getCategories(): Promise<Category[]> {
  return getActiveCategories().catch(() => FALLBACK_CATEGORIES);
}

/** Throws when the table cannot be read, so a page can tell "missing" from "unavailable". */
export async function getCategoryStrict(slug: string): Promise<Category | null> {
  const categories = await getActiveCategories();
  return categories.find((category) => category.slug === slug) ?? null;
}

export const getLegendForMetadata = cache(async (slug: string) => {
  const legend = await getLegend(slug);
  if (!legend) return null;

  const [videos, world] = await Promise.all([
    safeOr(`legend videos ${slug}`, () => getLegendVideos(legend.id), [] as LegendVideoRow[]),
    safeOr(`legend world ${slug}`, () => getLegendWorld(legend.id), null),
  ]);
  return { legend, videos, world };
});

const EMPTY_LEGEND_EXTRAS: LegendExtras = {
  videos: [],
  chapters: [],
  timeline: [],
  relatedRows: [],
};

export const getLegendPage = cache(async (slug: string): Promise<RawLegendData | null> => {
  const legend = await getLegend(slug);
  if (!legend) return null;

  const extras = await safeOr(
    `legend page ${slug}`,
    () => getLegendExtras(legend.id, legend.category),
    EMPTY_LEGEND_EXTRAS
  );
  return { legend, ...extras };
});

/** `/world/<id>` accepts a uuid, or the text slug that older links and sitemaps used. */
export const resolveWorld = cache(
  async (id: string): Promise<{ id: string; row: WorldRow } | null> => {
    let decodedId = id;
    try {
      decodedId = decodeURIComponent(id);
    } catch {
      // A malformed escape is looked up as it is and ends as "not found".
    }

    const world = await getWorld(decodedId);
    if (world) return { id: decodedId, row: world };

    const feed = await getHomeFeed();
    const premiumSlugs = new Set(
      feed.categories.filter((c) => c.isPremiumByDefault && c.isActive).map((c) => c.slug)
    );
    const legacy = findLegacyWorld(feed.legends, premiumSlugs, decodedId);
    if (!legacy) return null;

    const representative = legacy.items[0];
    return {
      id: decodedId,
      row: {
        id: legacy.id,
        name: representative.sub_category?.trim() || categoryLabel("ar", representative.category),
        name_en:
          representative.sub_category_en?.trim() || categoryLabel("en", representative.category),
        cover_image_url: representative.card_image_url,
        created_at: representative.created_at,
      },
    };
  }
);
