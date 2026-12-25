import type { LegendRow, LegendVideoRow, StoryChapterRow, TimelineRow, WorldRow } from "@/types/database";
import type { Locale } from "./routing";
import { pickNullableText, pickRecord, pickText } from "./pick";

export function localizeLegend(row: LegendRow, locale: Locale): LegendRow {
  return {
    ...row,
    name: pickText(locale, row.name, row.name_en),
    title: pickText(locale, row.title, row.title_en),
    sub_category: pickNullableText(locale, row.sub_category, row.sub_category_en),
    quote: pickNullableText(locale, row.quote, row.quote_en),
    badge: pickNullableText(locale, row.badge, row.badge_en),
    desc_text: pickNullableText(locale, row.desc_text, row.desc_text_en),
    stats: pickRecord(locale, row.stats, row.stats_en),
  };
}

export function localizeVideo(row: LegendVideoRow, locale: Locale): LegendVideoRow {
  const englishSource = row.source_url_en?.trim() || row.youtube_url_en?.trim() || "";
  const useEnglishVideo = locale === "en" && Boolean(englishSource);
  if (!useEnglishVideo) {
    return { ...row, title: pickText(locale, row.title, row.title_en) };
  }
  return {
    ...row,
    title: pickText(locale, row.title, row.title_en),
    source_url: englishSource,
    poster_url: row.poster_url_en,
    youtube_url: row.youtube_url_en,
    youtube_id: row.youtube_id_en,
  };
}

export function localizeChapter(row: StoryChapterRow, locale: Locale): StoryChapterRow {
  return {
    ...row,
    title: pickText(locale, row.title, row.title_en),
    content: pickText(locale, row.content, row.content_en),
    quote: pickNullableText(locale, row.quote, row.quote_en),
  };
}

export function localizeTimelineEvent(row: TimelineRow, locale: Locale): TimelineRow {
  return {
    ...row,
    title: pickText(locale, row.title, row.title_en),
    description: pickText(locale, row.description, row.description_en),
    badge: pickNullableText(locale, row.badge, row.badge_en),
  };
}

export function localizeWorld(row: WorldRow, locale: Locale): WorldRow {
  return { ...row, name: pickText(locale, row.name, row.name_en) };
}
