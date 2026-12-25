import { getSiteSections, type HomeFeed } from "@/lib/catalog/build-feed";
import { legendHref, type LegendCardRow } from "@/lib/catalog/card-projection";
import type { Translator } from "@/i18n/types";

export type ChromeNav = {
  sections: { id: string; title: string }[];
  worlds: { id: string; title: string; href: string; count: number }[];
  topLegends: { id: string; name: string; href: string }[];
};

const FOOTER_LEGEND_LIMIT = 6;

export const EMPTY_CHROME: ChromeNav = { sections: [], worlds: [], topLegends: [] };

export function chromeFromFeed(
  feed: HomeFeed,
  legends: LegendCardRow[],
  t: Translator
): ChromeNav {
  return {
    sections: getSiteSections(feed, t),
    worlds: feed.categoryBanners.map((banner) => ({
      id: banner.id,
      title: banner.title,
      href: banner.href,
      count: banner.count,
    })),
    topLegends: legends
      .filter((legend) => legend.is_featured)
      .slice(0, FOOTER_LEGEND_LIMIT)
      .map((legend) => ({
        id: legend.id,
        name: legend.name,
        href: legendHref(legend),
      })),
  };
}
