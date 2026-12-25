import type { HomeFeed } from "@/lib/catalog/build-feed";
import { legendHref, type LegendCardRow } from "@/lib/catalog/card-projection";
import type { TimelineTitleRow } from "@/types/catalog";
import { pickText } from "@/i18n/pick";
import { categoryLabel } from "@/i18n/taxonomy";
import type { Locale } from "@/i18n/routing";
import { humanizeSlug, matchScore, type WeightedField } from "./search-match";

export type ResultType = "legend" | "category" | "video";

export type SearchResult = {
  type: ResultType;
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export type TimelineTitles = Map<string, TimelineTitleRow[]>;

const RESULT_LIMIT = 6;
const SUGGESTED_VIDEOS = 3;

export function groupTimelineTitles(rows: TimelineTitleRow[]): TimelineTitles {
  const byLegend: TimelineTitles = new Map();
  for (const row of rows) {
    if (!row.legend_id) continue;
    byLegend.set(row.legend_id, [...(byLegend.get(row.legend_id) ?? []), row]);
  }
  return byLegend;
}

function legendSearchFields(
  legend: LegendCardRow,
  timelineTitles: TimelineTitles,
  locale: Locale
): WeightedField[] {
  const titles = (timelineTitles.get(legend.id) ?? [])
    .map((row) => pickText(locale, row.title, row.title_en))
    .join(" ");
  return [
    { text: legend.name, weight: 10 },
    { text: humanizeSlug(legend.slug), weight: 9 },
    { text: legend.title, weight: 6 },
    { text: legend.quote ?? "", weight: 4 },
    { text: legend.sub_category ?? "", weight: 3 },
    { text: categoryLabel(locale, legend.category), weight: 3 },
    { text: legend.badge ?? "", weight: 2 },
    { text: legend.desc_text ?? "", weight: 2 },
    { text: titles, weight: 2 },
  ];
}

function videoPool(feed: HomeFeed): SearchResult[] {
  const featured = feed.featuredDocumentary;
  return [
    ...(featured
      ? [
          {
            type: "video" as const,
            id: featured.id,
            title: featured.title,
            subtitle: featured.legendName,
            image: featured.image,
            href: featured.legendHref,
          },
        ]
      : []),
    ...feed.documentaryShelf.map((video) => ({
      type: "video" as const,
      id: video.id,
      title: video.title,
      subtitle: video.subtitle,
      image: video.image,
      href: video.href,
    })),
  ];
}

function legendResult(legend: LegendCardRow): SearchResult {
  return {
    type: "legend",
    id: legend.id,
    title: legend.name,
    subtitle: legend.title,
    image: legend.card_image_url,
    href: legendHref(legend),
  };
}

/** Best matches first; rows that do not match at all are dropped. */
function rank<T>(rows: T[], score: (row: T) => number): T[] {
  return rows
    .map((row) => ({ row, score: score(row) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, RESULT_LIMIT)
    .map((entry) => entry.row);
}

export function buildResults(
  query: string,
  legends: LegendCardRow[],
  feed: HomeFeed,
  timelineTitles: TimelineTitles,
  locale: Locale,
  documentedSuffix: string
): SearchResult[] {
  const categories = feed.categoryBanners.map(
    (banner): SearchResult => ({
      type: "category",
      id: banner.id,
      title: banner.title,
      subtitle: `${banner.count} ${documentedSuffix}`,
      image: banner.image,
      href: banner.href,
    })
  );
  const videos = videoPool(feed);

  if (!query) {
    return [
      ...legends.filter((legend) => legend.is_featured).slice(0, RESULT_LIMIT).map(legendResult),
      ...categories.slice(0, RESULT_LIMIT),
      ...videos.slice(0, SUGGESTED_VIDEOS),
    ];
  }

  return [
    ...rank(legends, (legend) =>
      matchScore(query, legendSearchFields(legend, timelineTitles, locale))
    ).map(legendResult),
    ...rank(categories, (category) => matchScore(query, [{ text: category.title, weight: 10 }])),
    ...rank(videos, (video) =>
      matchScore(query, [
        { text: video.title, weight: 8 },
        { text: video.subtitle, weight: 5 },
      ])
    ),
  ];
}
