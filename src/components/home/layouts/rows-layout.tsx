import { Link } from "@/components/ui/link";
import { CARD_LINK, SlotPicture, TextBar, type Slot } from "./slot";

/** Picture beside its story, two to a line: for sections whose text is the hook. */
export function RowsLayout({ items }: { items: Slot[] }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      {items.map((item, index) => (
        <li key={item?.id ?? index}>
          <Row item={item} />
        </li>
      ))}
    </ul>
  );
}

function Row({ item }: { item: Slot }) {
  const body = (
    <article className="card-frame flex items-center">
      <div className="relative aspect-[4/3] w-2/5 shrink-0 overflow-hidden sm:aspect-video sm:w-[46%]">
        <SlotPicture item={item} sizes="(min-width: 1024px) 310px, 46vw" />
      </div>
      <div className="min-w-0 flex-1 px-4 md:px-5">
        <h3 className="line-clamp-2 font-sans text-base leading-snug font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright md:text-lg">
          {item ? <bdi>{item.title}</bdi> : <TextBar width="w-2/3" />}
        </h3>
        <p className="mt-1 truncate text-caption text-accent-gold">
          {item ? item.meta : <TextBar width="w-1/3" />}
        </p>
        <p className="mt-2 hidden text-caption leading-relaxed text-neutral-300 sm:line-clamp-2">
          {item ? item.text : <TextBar width="w-full" />}
        </p>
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
