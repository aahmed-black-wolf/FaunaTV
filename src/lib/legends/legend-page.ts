import type {
  LegendRow,
  LegendVideoRow,
  StoryChapterRow,
  TimelineRow,
} from "@/types/database";
import { legendHref, type ShelfCardData } from "@/lib/catalog/card-projection";
import type { RawLegendData, RelatedRow } from "@/types/catalog";
import {
  localizeChapter,
  localizeLegend,
  localizeTimelineEvent,
  localizeVideo,
} from "@/i18n/localize";
import { pickNullableText, pickText } from "@/i18n/pick";
import { categoryLabel } from "@/i18n/taxonomy";
import type { Locale } from "@/i18n/routing";
import { hashSalt, shuffleTail } from "@/lib/randomize";

export type LegendPageData = {
  legend: LegendRow;
  videos: LegendVideoRow[];
  chapters: StoryChapterRow[];
  timeline: TimelineRow[];
  related: ShelfCardData[];
};

const RELATED_LIMIT = 10;

function buildRelated(
  rows: RelatedRow[],
  subCategory: string | null,
  salt: number,
  locale: Locale,
  seed: number
): ShelfCardData[] {
  const sameWorld = rows.filter((row) => row.sub_category === subCategory);
  const rest = rows.filter((row) => row.sub_category !== subCategory);
  const ordered = [
    ...shuffleTail(sameWorld, (row) => row.is_featured, seed, salt),
    ...shuffleTail(rest, (row) => row.is_featured, seed, salt + 1),
  ];

  return ordered.slice(0, RELATED_LIMIT).map((row) => {
    const quote = pickNullableText(locale, row.quote, row.quote_en);
    return {
      id: row.id,
      title: pickText(locale, row.name, row.name_en),
      subtitle: quote?.trim() || pickText(locale, row.title, row.title_en),
      badge: pickNullableText(locale, row.badge, row.badge_en) ?? "",
      kicker:
        pickNullableText(locale, row.sub_category, row.sub_category_en)?.trim() ||
        categoryLabel(locale, row.category),
      image: row.card_image_url,
      backdrop: row.backdrop_image_url || row.card_image_url,
      href: legendHref(row),
      featured: row.is_featured,
      isPremium: row.is_premium,
    };
  });
}

export function buildLegendPage(raw: RawLegendData, locale: Locale, seed: number): LegendPageData {
  return {
    legend: localizeLegend(raw.legend, locale),
    videos: raw.videos.map((video) => localizeVideo(video, locale)),
    chapters: raw.chapters.map((chapter) => localizeChapter(chapter, locale)),
    timeline: raw.timeline.map((event) => localizeTimelineEvent(event, locale)),
    related: buildRelated(
      raw.relatedRows,
      raw.legend.sub_category,
      hashSalt(raw.legend.slug),
      locale,
      seed
    ),
  };
}
