import { PosterCard } from "@/components/common/poster-card";
import { ShelfRow } from "@/components/common/shelf-row";
import { VideoCard } from "@/components/common/video-card";
import { TextBar, type Slot } from "./slot";

/** A row to swipe through, for long lists where every card weighs the same. */
export function RailLayout({ items, isVideo = false }: { items: Slot[]; isVideo?: boolean }) {
  const cards = items.filter((item) => item !== null);
  if (cards.length === 0) return <RailPlaceholder />;

  return (
    <ShelfRow>
      {cards.map((item) =>
        isVideo ? (
          <VideoCard
            key={item.id}
            href={item.href}
            title={item.title}
            subtitle={item.meta}
            image={item.image}
          />
        ) : (
          <PosterCard key={item.id} item={{ ...item, kicker: item.meta }} variant="medium" />
        )
      )}
    </ShelfRow>
  );
}

function RailPlaceholder() {
  return (
    <div className="rail relative -mx-(--page-gutter) md:mx-0">
      <div className="flex gap-4 overflow-hidden px-(--page-gutter) py-(--rail-room) md:gap-5 md:px-0">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="card-frame w-[248px] shrink-0 sm:w-[300px]">
            <div className="relative aspect-video">
              <span className="image-skeleton" />
            </div>
            <div className="p-4">
              <p className="text-base leading-snug">
                <TextBar width="w-2/3" />
              </p>
              <p className="mt-1 text-caption">
                <TextBar width="w-1/3" />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
