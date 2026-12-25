import "server-only";
import type { Locale } from "@/i18n/routing";
import { translatorFor } from "@/i18n/translator";
import { getCatalogView } from "@/lib/catalog/catalog-view";
import { coverOf, toStory, type Collection } from "./collection";

/** Null when no such world has any story. Throws when the catalog cannot be read. */
export async function getWorldPage(locale: Locale, id: string): Promise<Collection | null> {
  const { feed, legends } = await getCatalogView(locale);
  const world = feed.worldGroups.find((group) => group.id === id);
  if (!world || world.items.length === 0) return null;

  const textById = new Map(legends.map((row) => [row.id, row.desc_text]));
  return {
    title: world.title,
    description: translatorFor(locale)("worldPage.description"),
    heroImage: coverOf(world.items),
    stories: world.items.map((item) => toStory(item, textById.get(item.id))),
    others: feed.categoryBanners
      .filter((banner) => banner.id !== id)
      .map(({ id: bannerId, href, title, image }) => ({ id: bannerId, href, title, image })),
  };
}
