"use client";

import { useMemo } from "react";
import { chromeFromFeed, type ChromeNav } from "@/lib/layout/chrome";
import { useTranslations } from "next-intl";
import type { HomeFeed } from "@/lib/catalog/build-feed";
import type { LegendCardRow } from "@/lib/catalog/card-projection";

export function useChromeNav(feed: HomeFeed, legends: LegendCardRow[]): ChromeNav {
  const t = useTranslations();
  return useMemo(() => chromeFromFeed(feed, legends, t), [feed, legends, t]);
}
