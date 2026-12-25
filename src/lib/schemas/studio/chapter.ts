import { z } from "zod";
import type { StoryChapterInsert, StoryChapterRow } from "@/types/database";
import { optionalText, requiredText, textOrNull } from "./common";

export const CHAPTER_LOCALIZED_FIELDS = ["title", "content", "quote"] as const;

export const chapterSchema = z.object({
  legend_id: z.string(),
  chapter_number: z.string().regex(/^\s*[1-9]\d*\s*$/, "اكتب رقمًا صحيحًا."),
  title: requiredText,
  content: requiredText,
  quote: optionalText,
  image_url: optionalText,
  title_en: optionalText,
  content_en: optionalText,
  quote_en: optionalText,
});

export type ChapterValues = z.infer<typeof chapterSchema>;

export const EMPTY_CHAPTER: ChapterValues = {
  legend_id: "",
  chapter_number: "1",
  title: "",
  content: "",
  quote: "",
  image_url: "",
  title_en: "",
  content_en: "",
  quote_en: "",
};

export const chapterToValues = (row: StoryChapterRow): ChapterValues => ({
  legend_id: row.legend_id ?? "",
  chapter_number: String(row.chapter_number),
  title: row.title,
  content: row.content,
  quote: row.quote ?? "",
  image_url: row.image_url ?? "",
  title_en: row.title_en ?? "",
  content_en: row.content_en ?? "",
  quote_en: row.quote_en ?? "",
});

export const valuesToChapter = (
  values: ChapterValues,
  displayOrder: number
): StoryChapterInsert => ({
  legend_id: values.legend_id || null,
  chapter_number: Number.parseInt(values.chapter_number, 10),
  title: values.title.trim(),
  content: values.content.trim(),
  quote: textOrNull(values.quote),
  image_url: textOrNull(values.image_url),
  display_order: displayOrder,
  title_en: textOrNull(values.title_en),
  content_en: textOrNull(values.content_en),
  quote_en: textOrNull(values.quote_en),
});
