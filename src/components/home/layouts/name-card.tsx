import { Link } from "@/components/ui/link";
import { CARD_LINK, SlotPicture, TextBar, type Slot } from "./slot";

/** A squarer picture with its name on a band underneath. */
export function NameCard({ item, sizes }: { item: Slot; sizes: string }) {
  const body = (
    <article className="card-frame">
      <div className="relative aspect-[4/3] overflow-hidden">
        <SlotPicture item={item} sizes={sizes} />
      </div>
      <div className="flex min-h-12 items-center justify-between gap-3 px-3.5 py-2.5 md:px-4">
        <h3 className="min-w-0 flex-1 truncate font-sans text-body font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright">
          {item ? <bdi>{item.title}</bdi> : <TextBar width="w-2/3" />}
        </h3>
        {item && <p className="hidden max-w-[45%] truncate text-caption text-neutral-400 sm:block">{item.meta}</p>}
      </div>
    </article>
  );

  if (!item) return <div className={CARD_LINK}>{body}</div>;
  return (
    <Link href={item.href} data-card className={CARD_LINK}>
      {body}
    </Link>
  );
}
