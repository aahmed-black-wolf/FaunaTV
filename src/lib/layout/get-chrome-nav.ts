import "server-only";
import { cache } from "react";

import { holdBriefly } from "@/lib/cache/hold-briefly";
import { getCatalogView, type CatalogView } from "@/lib/catalog/catalog-view";
import { chromeFromFeed, EMPTY_CHROME, type ChromeNav } from "@/lib/layout/chrome";
import { translatorFor } from "@/i18n/translator";
import type { Locale } from "@/i18n/routing";

export const getChromeNav = cache(async (locale: Locale): Promise<ChromeNav> => {
  let view: CatalogView;
  try {
    view = await getCatalogView(locale);
  } catch (error) {
    console.error("[chrome] feed unavailable, rendering without nav:", error);
    await holdBriefly();
    return EMPTY_CHROME;
  }
  return chromeFromFeed(view.feed, view.legends, translatorFor(locale));
});
