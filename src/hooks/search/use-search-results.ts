"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import type { RawFeed } from "@/lib/catalog/build-feed";
import { useCatalogFeed, useTimelineTitles } from "@/hooks/catalog/use-catalog-queries";
import { useFeedView } from "@/hooks/catalog/use-feed-view";
import type { TimelineTitleRow } from "@/types/catalog";
import { buildResults, groupTimelineTitles } from "@/lib/search/build-results";

const EMPTY_FEED: RawFeed = {
  legends: [],
  videos: [],
  worlds: [],
  legendWorlds: [],
  categories: [],
};
const NO_TITLES: TimelineTitleRow[] = [];

export function useSearchResults(query: string) {
  const locale = useLocale();
  const t = useTranslations();
  const { data = EMPTY_FEED, isPending } = useCatalogFeed();
  const { data: titles = NO_TITLES } = useTimelineTitles();
  const { legends, feed } = useFeedView(data);
  const timelineTitles = useMemo(() => groupTimelineTitles(titles), [titles]);

  const results = useMemo(
    () =>
      buildResults(
        query,
        legends,
        feed,
        timelineTitles,
        locale,
        t("common.documentedLegendCountSuffix")
      ),
    [query, legends, feed, timelineTitles, locale, t]
  );

  return { results, isLoading: isPending };
}
