import "server-only";
import { cache } from "react";
import type { Locale } from "@/i18n/routing";
import { SERVER_SEED } from "@/lib/randomize";
import { buildFeed, toLocalizedCard, type HomeFeed } from "./build-feed";
import type { LegendCardRow } from "./card-projection";
import { getHomeFeed } from "./catalog-queries";

export type CatalogView = { feed: HomeFeed; legends: LegendCardRow[] };

/**
 * The whole catalog in one language, built once per request. Pages pick what they show from it, so
 * the browser never receives the rest. Throws when the catalog cannot be read.
 */
export const getCatalogView = cache(async (locale: Locale): Promise<CatalogView> => {
  const raw = await getHomeFeed();
  return {
    feed: buildFeed(
      raw.legends,
      raw.videos,
      raw.worlds,
      raw.legendWorlds,
      locale,
      SERVER_SEED,
      raw.categories
    ),
    legends: raw.legends.map((row) => toLocalizedCard(row, locale)),
  };
});
