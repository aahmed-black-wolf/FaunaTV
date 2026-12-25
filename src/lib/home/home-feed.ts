import "server-only";
import type { Locale } from "@/i18n/routing";
import { translatorFor } from "@/i18n/translator";
import type { HomeFeed } from "@/lib/catalog/build-feed";
import type { ShelfCardData } from "@/lib/catalog/card-projection";
import { getCatalogView } from "@/lib/catalog/catalog-view";
import type { HeroLegend } from "@/lib/catalog/hero-legends";
import { getLibraryItems } from "./library";
import type { HomeShelf, HomeShelfItem, HomeShelfLayout } from "./shelf";

const toItem = (card: ShelfCardData): HomeShelfItem => ({
  id: card.id,
  href: card.href,
  title: card.title,
  meta: card.kicker,
  text: card.subtitle,
  image: card.image,
  featured: card.featured,
});

type FilledShelf = { shelf: HomeShelf; items: HomeShelfItem[] };

/** Category sections take turns, and each shows no more than its layout holds well. */
const CATEGORY_LAYOUTS: { layout: HomeShelfLayout; limit: number }[] = [
  { layout: "rows", limit: 6 },
  { layout: "rail", limit: Infinity },
  { layout: "magazine", limit: 6 },
];

const fill = (shelf: Omit<HomeShelf, "count">, items: HomeShelfItem[]): FilledShelf => ({
  shelf: { ...shelf, count: items.length },
  items,
});

function catalogShelves(view: HomeFeed, locale: Locale): FilledShelf[] {
  const t = translatorFor(locale);
  const shelves = [
    fill(
      {
        id: "legends",
        title: t("home.legends.title"),
        subtitle: t("home.legends.subtitle"),
        layout: "spotlight",
        order: "featured-first",
      },
      view.legendaryIcons.map(toItem)
    ),
    fill(
      {
        id: "worlds",
        title: t("home.worlds.title"),
        layout: "mosaic",
        order: "fixed",
        more: { href: "/ocean", label: t("home.worlds.oceanCta") },
      },
      view.categoryBanners.map((banner) => ({
        id: banner.id,
        href: banner.href,
        title: banner.title,
        meta: "",
        text: "",
        image: banner.image,
      }))
    ),
    fill(
      {
        id: "discover",
        title: t("home.discover.title"),
        subtitle: t("home.discover.subtitle"),
        layout: "shuffle",
        order: "shuffled",
      },
      view.mixedDiscover.map(toItem)
    ),
    ...view.categorySections.map((section, index) => {
      const { layout, limit } = CATEGORY_LAYOUTS[index % CATEGORY_LAYOUTS.length];
      return fill(
        {
          id: section.slug,
          title: section.title,
          subtitle: section.description,
          layout,
          order: "fixed",
          more: { href: section.href, label: t("categoryPage.seeAll") },
        },
        section.items.slice(0, limit).map(toItem)
      );
    }),
  ];
  return shelves.filter(({ items }) => items.length > 0);
}

export type HomePage = {
  isEmpty: boolean;
  heroLegends: HeroLegend[];
  /** The first row travels with the page; the others are requested as the visitor nears them. */
  documentaries: FilledShelf;
  shelves: FilledShelf[];
};

/** Throws when the catalog cannot be read. */
export async function getHomePage(locale: Locale): Promise<HomePage> {
  const t = translatorFor(locale);
  const { feed: view, legends } = await getCatalogView(locale);
  return {
    isEmpty: legends.length === 0,
    heroLegends: view.heroLegends,
    documentaries: fill(
      {
        id: "documentaries",
        title: t("home.documentaries.title"),
        subtitle: t("home.documentaries.subtitle"),
        layout: "videos",
        order: "fixed",
      },
      view.documentaryShelf.map((card) => ({
        id: card.id,
        href: `${card.href}#theatre`,
        title: card.title,
        meta: card.subtitle,
        text: "",
        image: card.image,
      }))
    ),
    shelves: catalogShelves(view, locale),
  };
}

/** The cards of one lazily loaded row, or null when there is no such row. */
export async function getHomeShelfItems(
  locale: Locale,
  shelfId: string
): Promise<HomeShelfItem[] | null> {
  const library = await getLibraryItems(locale, shelfId);
  if (library) return library;
  const { feed } = await getCatalogView(locale);
  const shelves = catalogShelves(feed, locale);
  return shelves.find(({ shelf }) => shelf.id === shelfId)?.items ?? null;
}
