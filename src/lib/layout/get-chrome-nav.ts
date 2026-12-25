import "server-only";
import { cache } from "react";

import { getHomeFeed } from "@/lib/catalog/catalog-queries";
import { holdBriefly } from "@/lib/cache/hold-briefly";
import { buildFeed, toLocalizedCard } from "@/lib/catalog/build-feed";
import { chromeFromFeed, EMPTY_CHROME, type ChromeNav } from "@/lib/layout/chrome";
import { SERVER_SEED } from "@/lib/randomize";
import { translatorFor } from "@/i18n/translator";
import type { Locale } from "@/i18n/routing";

export const getChromeNav = cache(async (locale: Locale): Promise<ChromeNav> => {
  let raw: Awaited<ReturnType<typeof getHomeFeed>>;
  try {
    raw = await getHomeFeed();
  } catch (error) {
    console.error("[chrome] feed unavailable, rendering without nav:", error);
    await holdBriefly();
    return EMPTY_CHROME;
  }
  const feed = buildFeed(
    raw.legends,
    raw.videos,
    raw.worlds,
    raw.legendWorlds,
    locale,
    SERVER_SEED,
    raw.categories
  );
  return chromeFromFeed(
    feed,
    raw.legends.map((row) => toLocalizedCard(row, locale)),
    translatorFor(locale)
  );
});
