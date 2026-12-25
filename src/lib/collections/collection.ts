import type { ShelfCardData } from "@/lib/catalog/card-projection";
import { summarize } from "./summary";

export type CollectionStory = {
  id: string;
  href: string;
  title: string;
  image: string | null;
  summary: string;
};

export type CollectionLink = { id: string; href: string; title: string; image: string | null };

/** What a world page and a category page both show: a set of stories, and where to go next. */
export type Collection = {
  title: string;
  description: string | null;
  heroImage: string | null;
  stories: CollectionStory[];
  others: CollectionLink[];
};

export function toStory(card: ShelfCardData, text: string | null | undefined): CollectionStory {
  return {
    id: card.id,
    href: card.href,
    title: card.title,
    image: card.image,
    summary: summarize(text) || card.subtitle,
  };
}

/** The first story opens the page in large, so the hero shows another animal. */
export function coverOf(cards: ShelfCardData[]): string | null {
  const cover = cards.at(-1);
  return cover ? cover.backdrop || cover.image : null;
}
