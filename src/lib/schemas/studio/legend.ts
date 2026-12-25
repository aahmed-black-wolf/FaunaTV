import { z } from "zod";
import type { FieldPair } from "@/lib/studio/localization-status";
import { localizedPairs } from "@/lib/studio/localization-status";
import { BRAND_ACCENT } from "@/lib/constants";
import type { LegendInsert, LegendRow, LegendStats } from "@/types/database";
import { optionalText, requiredText, textOrNull } from "./common";

export const LEGEND_LOCALIZED_FIELDS = [
  "name",
  "title",
  "sub_category",
  "quote",
  "badge",
  "desc_text",
] as const;

/** Returns null when the text is not a JSON object. */
export function parseStats(text: string): LegendStats | null {
  try {
    const parsed: unknown = JSON.parse(text.trim() || "{}");
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return Object.fromEntries(Object.entries(parsed).map(([key, value]) => [key, String(value)]));
  } catch {
    return null;
  }
}

export const formatStats = (stats: LegendStats | null) => JSON.stringify(stats ?? {}, null, 2);

const statsJson = (message: string) =>
  z.string().refine((text) => parseStats(text) !== null, message);

export const legendSchema = z.object({
  slug: requiredText,
  name: requiredText,
  title: requiredText,
  category: requiredText,
  sub_category: optionalText,
  world_ids: z.array(z.string()),
  quote: optionalText,
  badge: optionalText,
  desc_text: optionalText,
  card_image_url: requiredText,
  backdrop_image_url: optionalText,
  statsText: statsJson('صيغة JSON غير صحيحة — يجب أن تكون كائنًا مثل {"المفتاح": "القيمة"}.'),
  is_featured: z.boolean(),
  is_premium: z.boolean(),
  name_en: optionalText,
  title_en: optionalText,
  sub_category_en: optionalText,
  quote_en: optionalText,
  badge_en: optionalText,
  desc_text_en: optionalText,
  statsTextEn: statsJson('Invalid JSON — must be an object like {"Key": "Value"}.'),
});

export type LegendValues = z.infer<typeof legendSchema>;

export const EMPTY_LEGEND: LegendValues = {
  slug: "",
  name: "",
  title: "",
  category: "predators",
  sub_category: "",
  world_ids: [],
  quote: "",
  badge: "",
  desc_text: "",
  card_image_url: "",
  backdrop_image_url: "",
  statsText: "{}",
  is_featured: true,
  is_premium: false,
  name_en: "",
  title_en: "",
  sub_category_en: "",
  quote_en: "",
  badge_en: "",
  desc_text_en: "",
  statsTextEn: "{}",
};

export const legendPairs = (row: LegendRow): FieldPair[] => [
  ...localizedPairs(row, LEGEND_LOCALIZED_FIELDS),
  [row.stats, row.stats_en],
];

export const legendValuePairs = (values: LegendValues): FieldPair[] => [
  ...localizedPairs(values, LEGEND_LOCALIZED_FIELDS),
  [parseStats(values.statsText), parseStats(values.statsTextEn)],
];

export const legendToValues = (row: LegendRow, worldIds: string[]): LegendValues => ({
  slug: row.slug,
  name: row.name,
  title: row.title,
  category: row.category,
  sub_category: row.sub_category ?? "",
  world_ids: worldIds,
  quote: row.quote ?? "",
  badge: row.badge ?? "",
  desc_text: row.desc_text ?? "",
  card_image_url: row.card_image_url,
  backdrop_image_url: row.backdrop_image_url ?? "",
  statsText: formatStats(row.stats),
  is_featured: row.is_featured,
  is_premium: row.is_premium,
  name_en: row.name_en ?? "",
  title_en: row.title_en ?? "",
  sub_category_en: row.sub_category_en ?? "",
  quote_en: row.quote_en ?? "",
  badge_en: row.badge_en ?? "",
  desc_text_en: row.desc_text_en ?? "",
  statsTextEn: formatStats(row.stats_en),
});

export function valuesToLegend(values: LegendValues): LegendInsert {
  const statsEn = parseStats(values.statsTextEn) ?? {};
  return {
    slug: values.slug.trim(),
    name: values.name.trim(),
    title: values.title.trim(),
    category: values.category as LegendInsert["category"],
    sub_category: textOrNull(values.sub_category),
    quote: textOrNull(values.quote),
    badge: textOrNull(values.badge),
    desc_text: textOrNull(values.desc_text),
    card_image_url: values.card_image_url.trim(),
    backdrop_image_url: textOrNull(values.backdrop_image_url),
    accent_color: BRAND_ACCENT,
    stats: parseStats(values.statsText) ?? {},
    is_featured: values.is_featured,
    is_premium: values.is_premium,
    name_en: textOrNull(values.name_en),
    title_en: textOrNull(values.title_en),
    sub_category_en: textOrNull(values.sub_category_en),
    quote_en: textOrNull(values.quote_en),
    badge_en: textOrNull(values.badge_en),
    desc_text_en: textOrNull(values.desc_text_en),
    stats_en: Object.keys(statsEn).length > 0 ? statsEn : null,
  };
}
