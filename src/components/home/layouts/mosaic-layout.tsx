import { PlaceTile } from "@/components/common/place-tile";
import type { Slot } from "./slot";

/** Places to enter, all in view at once. Every fifth tile is large, on alternating sides. */
export function MosaicLayout({ items }: { items: Slot[] }) {
  return (
    <ul className="grid grid-flow-dense grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
      {items.map((item, index) => {
        const isLarge = index % 5 === 0;
        const side = index % 10 === 5 ? "lg:col-start-3" : "";
        return (
          <li key={item?.id ?? index} className={isLarge ? `col-span-2 lg:row-span-2 ${side}` : ""}>
            {item ? (
              <PlaceTile
                href={item.href}
                title={item.title}
                image={item.image}
                isLarge={isLarge}
                className="h-full"
                sizes={isLarge ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 330px, 50vw"}
              />
            ) : (
              <div className={`card-frame aspect-video ${isLarge ? "lg:aspect-auto lg:h-full" : ""}`}>
                <span className="image-skeleton" />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
