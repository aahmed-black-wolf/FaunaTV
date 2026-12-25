import { z } from "zod";
import { resolveVideoSource } from "@/lib/catalog/video-source";
import { extractYouTubeId, isValidTimestamp } from "@/lib/catalog/youtube";
import {
  normalizeChapters,
  VIDEO_LICENSE_TYPES,
  VIDEO_TYPES,
  type LegendVideoInsert,
  type LegendVideoRow,
} from "@/types/database";
import { optionalText, optionalTimestamp, requiredText, textOrNull } from "./common";

export const VIDEO_LOCALIZED_FIELDS = ["title"] as const;

export const videoSchema = z
  .object({
    legend_id: z.string(),
    title: requiredText,
    title_en: optionalText,
    video_type: z.enum(VIDEO_TYPES),
    audio_lang: z.enum(["", "ar", "en", "both"]),
    source_url: z
      .string()
      .refine((url) => resolveVideoSource(url) !== null, "هذا ليس رابطًا صالحًا."),
    source_url_en: z
      .string()
      .refine(
        (url) => !url.trim() || resolveVideoSource(url) !== null,
        "This is not a valid URL."
      ),
    poster_url: optionalText,
    poster_url_en: optionalText,
    duration: optionalTimestamp,
    chapters: z.array(
      z.object({
        time: z.string().refine(isValidTimestamp, "اكتب الوقت بصيغة 01:20."),
        label: requiredText,
      })
    ),
    license_cleared: z.boolean(),
    license_type: z.enum(["", ...VIDEO_LICENSE_TYPES]),
    license_source: optionalText,
    license_note: optionalText,
  })
  .refine((video) => !video.license_cleared || video.license_type !== "", {
    path: ["license_type"],
    message: "اختر الأساس قبل الحفظ — إقرار بلا أساس ليس سجلًا.",
  });

export type VideoValues = z.infer<typeof videoSchema>;

export const EMPTY_VIDEO: VideoValues = {
  legend_id: "",
  title: "",
  title_en: "",
  video_type: "وثائقي",
  audio_lang: "",
  source_url: "",
  source_url_en: "",
  poster_url: "",
  poster_url_en: "",
  duration: "",
  chapters: [],
  license_cleared: false,
  license_type: "",
  license_source: "",
  license_note: "",
};

export function videoToValues(row: LegendVideoRow): VideoValues {
  const { duration, items } = normalizeChapters(row.chapters);
  return {
    legend_id: row.legend_id ?? "",
    title: row.title,
    title_en: row.title_en ?? "",
    video_type: row.video_type,
    audio_lang: row.audio_lang ?? "",
    source_url: row.source_url ?? row.youtube_url ?? "",
    source_url_en: row.source_url_en ?? row.youtube_url_en ?? "",
    poster_url: row.poster_url ?? "",
    poster_url_en: row.poster_url_en ?? "",
    duration: duration ?? "",
    chapters: items,
    license_cleared: row.license_cleared ?? false,
    license_type: (row.license_type as VideoValues["license_type"] | null) ?? "",
    license_source: row.license_source ?? "",
    license_note: row.license_note ?? "",
  };
}

const youTubeUrl = (url: string) =>
  resolveVideoSource(url)?.provider === "youtube" ? url : null;

export function valuesToVideo(values: VideoValues, displayOrder: number): LegendVideoInsert {
  const url = values.source_url.trim();
  const urlEn = values.source_url_en.trim();
  const cleared = values.license_cleared;
  return {
    legend_id: values.legend_id || null,
    title: values.title.trim(),
    title_en: textOrNull(values.title_en),
    video_type: values.video_type,
    source_url: url,
    source_url_en: urlEn || null,
    poster_url: textOrNull(values.poster_url),
    poster_url_en: textOrNull(values.poster_url_en),
    youtube_url: youTubeUrl(url),
    youtube_id: extractYouTubeId(url),
    youtube_url_en: youTubeUrl(urlEn),
    youtube_id_en: extractYouTubeId(urlEn),
    license_cleared: cleared,
    license_type: cleared ? values.license_type || null : null,
    license_source: cleared ? textOrNull(values.license_source) : null,
    license_note: cleared ? textOrNull(values.license_note) : null,
    audio_lang: values.audio_lang || null,
    chapters: {
      duration: textOrNull(values.duration),
      items: values.chapters.map(({ time, label }) => ({ time: time.trim(), label: label.trim() })),
    },
    display_order: displayOrder,
  };
}
