import { Link } from "@/components/ui/link";
import { CARD_LINK, SlotPicture, TextBar, type Slot } from "./slot";

/** One lead story with its opening lines, and a reading list beside it. */
export function MagazineLayout({ items }: { items: Slot[] }) {
  const [lead, ...rest] = items;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-7">
      <SlotLink item={lead}>
        <article className="card-frame h-full">
          <div className="relative aspect-video overflow-hidden">
            <SlotPicture item={lead} sizes="(min-width: 1024px) 800px, 100vw" />
          </div>
          <div className="p-5 md:p-6">
            <h3 className="line-clamp-2 min-h-[2lh] font-sans text-xl leading-snug font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright md:min-h-[1lh] md:text-2xl">
              {lead ? <bdi>{lead.title}</bdi> : <TextBar width="w-3/4" />}
            </h3>
            <p className="mt-2 line-clamp-2 min-h-[2lh] text-body leading-relaxed text-neutral-300">
              {lead ? lead.text : <TextBar width="w-full" />}
            </p>
          </div>
        </article>
      </SlotLink>

      <ul className="flex flex-col gap-3">
        {rest.map((item, index) => (
          <li key={item?.id ?? index} className="flex-1">
            <SlotLink item={item}>
              <article className="card-frame flex h-full items-center gap-4 p-2.5">
                <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl sm:w-40">
                  <SlotPicture item={item} sizes="160px" />
                </div>
                <div className="min-w-0 flex-1 pe-2">
                  <h3 className="line-clamp-2 font-sans text-base leading-snug font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright">
                    {item ? <bdi>{item.title}</bdi> : <TextBar width="w-5/6" />}
                  </h3>
                  <p className="mt-1 truncate text-caption text-neutral-400">
                    {item ? <bdi>{item.meta}</bdi> : <TextBar width="w-1/3" />}
                  </p>
                </div>
              </article>
            </SlotLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SlotLink({ item, children }: { item: Slot; children: React.ReactNode }) {
  const className = `${CARD_LINK} h-full`;
  if (!item) return <div className={className}>{children}</div>;
  return (
    <Link href={item.href} data-card className={className}>
      {children}
    </Link>
  );
}
