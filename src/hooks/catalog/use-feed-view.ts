"use client";

import { useMemo } from "react";
import { useSessionSeed } from "@/hooks/common/use-session-seed";
import { useLocale } from "next-intl";
import { buildFeed, toLocalizedCard, type RawFeed } from "@/lib/catalog/build-feed";

/** Turns the raw bilingual feed into the shelves for one language and one visitor's shuffle. */
export function useFeedView(raw: RawFeed) {
  const locale = useLocale();
  const seed = useSessionSeed();

  return useMemo(() => {
    const feed = buildFeed(
      raw.legends,
      raw.videos,
      raw.worlds,
      raw.legendWorlds,
      locale,
      seed,
      raw.categories
    );
    return {
      feed,
      legends: raw.legends.map((row) => toLocalizedCard(row, locale)),
      stats: {
        legendsCount: raw.legends.length,
        documentariesCount: raw.videos.filter((video) => video.legends).length,
        worldsCount: feed.categoryBanners.length + (feed.legendaryIcons.length > 0 ? 1 : 0),
      },
    };
  }, [raw, locale, seed]);
}
