import type { ContentCategoryRow } from "@/types/database";
import type { Locale } from "@/i18n/routing";

export type Category = {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  isPremiumByDefault: boolean;
  isActive: boolean;
  sortOrder: number;
  themeTint: string | null;
};

export function toCategory(row: ContentCategoryRow): Category {
  return {
    slug: row.id,
    nameAr: row.name_ar,
    nameEn: row.name_en,
    descriptionAr: row.description_ar,
    descriptionEn: row.description_en,
    isPremiumByDefault: row.default_is_premium,
    isActive: row.is_active,
    sortOrder: row.sort_order,
    themeTint: row.theme_tint,
  };
}

/** Keeps the navigation usable while the categories table cannot be read. */
export const FALLBACK_CATEGORIES: Category[] = [
  { slug: "predators", nameAr: "الشخصيات الأسطورية", nameEn: "Legendary Characters", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 10, themeTint: null },
  { slug: "survival", nameAr: "قصص النجاة", nameEn: "Survival Stories", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 20, themeTint: null },
  { slug: "ocean", nameAr: "أعماق المحيط", nameEn: "Ocean Depths", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 30, themeTint: "86 176 214" },
  { slug: "battles", nameAr: "معارك الحياة البرية", nameEn: "Battles of the Wild", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 40, themeTint: null },
];

export function categoryName(category: Category, locale: Locale): string {
  return locale === "en" ? category.nameEn : category.nameAr;
}

export function categoryDescription(category: Category, locale: Locale): string | null {
  return locale === "en" ? category.descriptionEn : category.descriptionAr;
}

export function categoryNameBySlug(categories: Category[], slug: string, locale: Locale): string {
  const match = categories.find((category) => category.slug === slug);
  return match ? categoryName(match, locale) : slug;
}
