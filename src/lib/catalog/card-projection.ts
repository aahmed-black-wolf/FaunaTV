import type { LegendRow } from "@/types/database";
import { pickNullableText, pickText } from "@/i18n/pick";
import { categoryLabel } from "@/i18n/taxonomy";
import { categoryNameBySlug, type Category } from "@/lib/catalog/categories";
import type { Locale } from "@/i18n/routing";

export type ShelfCardData = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  kicker: string;
  image: string;
  backdrop: string;
  href: string;
  featured: boolean;
  isPremium: boolean;
};

export type LegendCardRow = Pick<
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
  | "desc_text"
  | "desc_text_en"
  | "card_image_url"
  | "backdrop_image_url"
  | "is_featured"
  | "is_premium"
  | "created_at"
>;

export function legendHref(row: Pick<LegendCardRow, "category" | "slug">): string {
  return row.category === "ocean" ? `/ocean/${row.slug}` : `/legend/${row.slug}`;
}

export function toCard(
  row: LegendCardRow,
  locale: Locale,
  categories?: Category[]
): ShelfCardData {
  const quote = pickNullableText(locale, row.quote, row.quote_en);
  const categoryText = categories
    ? categoryNameBySlug(categories, row.category, locale)
    : categoryLabel(locale, row.category);

  return {
    id: row.id,
    title: pickText(locale, row.name, row.name_en),
    subtitle: quote?.trim() || pickText(locale, row.title, row.title_en),
    badge: pickNullableText(locale, row.badge, row.badge_en) ?? "",
    kicker:
      pickNullableText(locale, row.sub_category, row.sub_category_en)?.trim() ||
      categoryText,
    image: row.card_image_url,
    backdrop: row.backdrop_image_url || row.card_image_url,
    href: legendHref(row),
    featured: row.is_featured,
    isPremium: row.is_premium,
  };
}
