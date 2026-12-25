import "server-only";
import type { Locale } from "@/i18n/routing";
import { toLocalizedCard } from "@/lib/catalog/build-feed";
import { toCard } from "@/lib/catalog/card-projection";
import { getCategories, getLegendsInCategory } from "@/lib/catalog/catalog-queries";
import { getCatalogView } from "@/lib/catalog/catalog-view";
import { categoryDescription, categoryName, type Category } from "@/lib/catalog/categories";
import { coverOf, toStory, type Collection, type CollectionLink } from "./collection";

/** Throws when the catalog cannot be read. A category without stories comes back with none. */
export async function getCategoryPage(locale: Locale, category: Category): Promise<Collection> {
  const [rows, categories, { legends }] = await Promise.all([
    getLegendsInCategory(category.slug),
    getCategories(),
    getCatalogView(locale),
  ]);
  const cards = rows.map((row) => toCard(row, locale, categories));

  const others = categories.flatMap((other): CollectionLink[] => {
    const example = legends.find((row) => row.category === other.slug);
    if (other.slug === category.slug || !example) return [];
    return [
      {
        id: other.slug,
        href: `/category/${other.slug}`,
        title: categoryName(other, locale),
        image: example.card_image_url,
      },
    ];
  });

  return {
    title: categoryName(category, locale),
    description: categoryDescription(category, locale),
    heroImage: coverOf(cards),
    stories: rows.map((row, index) => toStory(cards[index], toLocalizedCard(row, locale).desc_text)),
    others,
  };
}
