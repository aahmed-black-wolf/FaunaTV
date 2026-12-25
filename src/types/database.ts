export type LegendCategory = string;

export type ContentCategoryRow = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  default_is_premium: boolean;
  is_active: boolean;
  sort_order: number;
  theme_tint: string | null;
};

export type LegendStats = Record<string, string>;

export type LegendRow = {
  id: string;
  slug: string;
  name: string;
  title: string;
  category: LegendCategory;
  sub_category: string | null;
  quote: string | null;
  badge: string | null;
  desc_text: string | null;
  card_image_url: string;
  backdrop_image_url: string | null;
  accent_color: string;
  stats: LegendStats;
  is_featured: boolean;
  is_premium: boolean;
  created_at: string;
  name_en: string | null;
  title_en: string | null;
  sub_category_en: string | null;
  quote_en: string | null;
  badge_en: string | null;
  desc_text_en: string | null;
  stats_en: LegendStats | null;
};

export type LegendInsert = Omit<LegendRow, "id" | "created_at">;

export type WorldRow = {
  id: string;
  name: string;
  cover_image_url: string | null;
  created_at: string;
  name_en: string | null;
};

export type WorldInsert = Omit<WorldRow, "id" | "created_at">;

export type LegendWorldLink = {
  legend_id: string;
  world_id: string;
};

export type VideoChapter = {
  time: string;
  label: string;
};

export type VideoChaptersData = {
  duration: string | null;
  items: VideoChapter[];
};

export function normalizeChapters(
  value: VideoChaptersData | VideoChapter[] | null | undefined
): VideoChaptersData {
  if (!value) return { duration: null, items: [] };
  if (Array.isArray(value)) return { duration: null, items: value };
  return { duration: value.duration ?? null, items: value.items ?? [] };
}

export type VideoType = "وثائقي" | "معركة" | "صيد" | "قصة" | "مقطع";

export const VIDEO_TYPES: VideoType[] = [
  "وثائقي",
  "معركة",
  "صيد",
  "قصة",
  "مقطع",
];

export type VideoLicenseType =
  | "owned"
  | "licensed"
  | "public_domain"
  | "creative_commons"
  | "permission"
  | "fair_use";

export const VIDEO_LICENSE_TYPES: VideoLicenseType[] = [
  "owned",
  "licensed",
  "public_domain",
  "creative_commons",
  "permission",
  "fair_use",
];

export type LegendVideoRow = {
  id: string;
  legend_id: string | null;
  title: string;
  video_type: VideoType;
  source_url: string | null;
  source_url_en: string | null;
  poster_url: string | null;
  poster_url_en: string | null;
  youtube_url: string | null;
  youtube_id: string | null;
  chapters: VideoChaptersData | VideoChapter[];
  display_order: number;
  created_at: string;
  title_en: string | null;
  youtube_url_en: string | null;
  youtube_id_en: string | null;
  license_cleared: boolean;
  license_type: VideoLicenseType | string | null;
  license_source: string | null;
  license_note: string | null;
  audio_lang: "ar" | "en" | "both" | null;
};

export type LegendVideoInsert = Omit<LegendVideoRow, "id" | "created_at">;

export type StoryChapterRow = {
  id: string;
  legend_id: string | null;
  chapter_number: number;
  title: string;
  content: string;
  quote: string | null;
  image_url: string | null;
  display_order: number;
  title_en: string | null;
  content_en: string | null;
  quote_en: string | null;
};

export type StoryChapterInsert = Omit<StoryChapterRow, "id">;

export type TimelineRow = {
  id: string;
  legend_id: string | null;
  year: string;
  title: string;
  description: string;
  badge: string | null;
  display_order: number;
  title_en: string | null;
  description_en: string | null;
  badge_en: string | null;
};

export type TimelineInsert = Omit<TimelineRow, "id">;

export type AdminTableName =
  | "legends"
  | "legend_videos"
  | "story_chapters"
  | "legend_timelines"
  | "worlds";
