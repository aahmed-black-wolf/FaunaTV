import type {
  LegendRow,
  LegendVideoRow,
  StoryChapterRow,
  TimelineRow,
} from "@/types/database";

export type RelatedRow = Pick<
  LegendRow,
  | "id"
  | "slug"
  | "name"
  | "name_en"
  | "title"
  | "title_en"
  | "category"
  | "sub_category"
  | "sub_category_en"
  | "quote"
  | "quote_en"
  | "badge"
  | "badge_en"
  | "card_image_url"
  | "backdrop_image_url"
  | "is_featured"
  | "is_premium"
>;

export type LegendExtras = {
  videos: LegendVideoRow[];
  chapters: StoryChapterRow[];
  timeline: TimelineRow[];
  relatedRows: RelatedRow[];
};

export type RawLegendData = LegendExtras & { legend: LegendRow };

export type TimelineTitleRow = {
  legend_id: string | null;
  title: string;
  title_en: string | null;
};
