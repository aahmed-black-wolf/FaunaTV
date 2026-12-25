import { z } from "zod";
import type { TimelineInsert, TimelineRow } from "@/types/database";
import { optionalText, requiredText, textOrNull } from "./common";

export const TIMELINE_LOCALIZED_FIELDS = ["title", "description", "badge"] as const;

export const timelineEventSchema = z.object({
  legend_id: z.string(),
  year: requiredText,
  title: requiredText,
  description: requiredText,
  badge: optionalText,
  title_en: optionalText,
  description_en: optionalText,
  badge_en: optionalText,
});

export type TimelineEventValues = z.infer<typeof timelineEventSchema>;

export const EMPTY_TIMELINE_EVENT: TimelineEventValues = {
  legend_id: "",
  year: "",
  title: "",
  description: "",
  badge: "",
  title_en: "",
  description_en: "",
  badge_en: "",
};

export const timelineEventToValues = (row: TimelineRow): TimelineEventValues => ({
  legend_id: row.legend_id ?? "",
  year: row.year,
  title: row.title,
  description: row.description,
  badge: row.badge ?? "",
  title_en: row.title_en ?? "",
  description_en: row.description_en ?? "",
  badge_en: row.badge_en ?? "",
});

export const valuesToTimelineEvent = (
  values: TimelineEventValues,
  displayOrder: number
): TimelineInsert => ({
  legend_id: values.legend_id || null,
  year: values.year.trim(),
  title: values.title.trim(),
  description: values.description.trim(),
  badge: textOrNull(values.badge),
  display_order: displayOrder,
  title_en: textOrNull(values.title_en),
  description_en: textOrNull(values.description_en),
  badge_en: textOrNull(values.badge_en),
});
