import type { HomeShelf, HomeShelfItem } from "@/lib/home/shelf";
import { MagazineLayout } from "./magazine-layout";
import { MosaicLayout } from "./mosaic-layout";
import { RailLayout } from "./rail-layout";
import { RowsLayout } from "./rows-layout";
import { ShuffleLayout } from "./shuffle-layout";
import type { Slot } from "./slot";
import { SpotlightLayout } from "./spotlight-layout";

/** Draws a section in its own layout. Without items it draws the same layout, empty. */
export function ShelfLayout({ shelf, items }: { shelf: HomeShelf; items?: HomeShelfItem[] }) {
  const slots: Slot[] = items ?? Array.from({ length: shelf.count }, () => null);

  switch (shelf.layout) {
    case "videos":
      return <RailLayout items={slots} isVideo />;
    case "rail":
      return <RailLayout items={slots} />;
    case "magazine":
      return <MagazineLayout items={slots} />;
    case "spotlight":
      return <SpotlightLayout items={slots} label={shelf.title} />;
    case "mosaic":
      return <MosaicLayout items={slots} />;
    case "shuffle":
      return <ShuffleLayout items={slots} />;
    case "rows":
      return <RowsLayout items={slots} />;
  }
}
