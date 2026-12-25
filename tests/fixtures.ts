import type { LegendCardRow } from "@/lib/catalog/card-projection";
import type { HomeFeed } from "@/lib/catalog/build-feed";
import type { LegendRow } from "@/types/database";

export function legendCard(overrides: Partial<LegendCardRow> = {}): LegendCardRow {
  return {
    id: "legend-1",
    slug: "scarface",
    name: "سكارفيس",
    name_en: "Scarface",
    title: "أسد المارا",
    title_en: "Lion of the Mara",
    category: "predators",
    sub_category: null,
    sub_category_en: null,
    quote: null,
    quote_en: null,
    badge: null,
    badge_en: null,
    desc_text: null,
    desc_text_en: null,
    card_image_url: "https://img.test/card.webp",
    backdrop_image_url: null,
    is_featured: false,
    is_premium: false,
    created_at: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

export const legendRow = (overrides: Partial<LegendRow> = {}): LegendRow =>
  legendCard(overrides) as LegendRow;

export const EMPTY_FEED: HomeFeed = {
  legendaryIcons: [],
  featuredDocumentary: null,
  mixedDiscover: [],
  categoryBanners: [],
  worldGroups: [],
  recentlyAdded: [],
  documentaryShelf: [],
  categorySections: [],
};
