/** One card of a home page row, in the visitor's language. */
export type HomeShelfItem = {
  id: string;
  href: string;
  title: string;
  /** Short line under the title: the kind of animal, a date, a scientific name. */
  meta: string;
  text: string;
  image: string | null;
  alt?: string;
  featured?: boolean;
};

/** Neighbouring sections never share a layout, so the page keeps changing as it is scrolled. */
export type HomeShelfLayout =
  | "videos"
  | "rail"
  | "magazine"
  | "spotlight"
  | "mosaic"
  | "shuffle"
  | "rows";

/** `order` tells the browser how to vary the row between visits. */
export type HomeShelfOrder = "fixed" | "featured-first" | "shuffled";

/** What the page needs to draw a row before its cards arrive. */
export type HomeShelf = {
  id: string;
  title: string;
  subtitle?: string | null;
  layout: HomeShelfLayout;
  order: HomeShelfOrder;
  /** How many cards will come, so the empty layout already has its final size. */
  count: number;
  more?: { href: string; label: string };
};

export type HomeShelfResponse = { items: HomeShelfItem[] };
