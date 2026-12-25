import { CardPicture } from "@/components/common/card-picture";
import type { HomeShelfItem } from "@/lib/home/shelf";

/** A place in a layout: its card, or null while the cards are on their way. */
export type Slot = HomeShelfItem | null;

export const CARD_LINK =
  "group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background";

/** Fills its positioned parent with the picture, or with the shimmer that stands in for it. */
export function SlotPicture({ item, sizes, isVideo }: { item: Slot; sizes: string; isVideo?: boolean }) {
  if (!item) return <span className="image-skeleton" />;
  return <CardPicture src={item.image} alt={item.alt ?? item.title} sizes={sizes} alwaysFill={isVideo} />;
}

/** One line of text that has not arrived. It takes the line height of the text it stands for. */
export function TextBar({ width }: { width: string }) {
  return (
    <span aria-hidden="true" className="flex h-[1lh] items-center">
      <span className={`h-[0.7em] rounded-full bg-white/10 ${width}`} />
    </span>
  );
}
