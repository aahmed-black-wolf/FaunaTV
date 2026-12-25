import { CardPicture } from "@/components/common/card-picture";
import { Link } from "@/components/ui/link";

export interface CardMedia {
  src: string | null | undefined;
  alt: string | null | undefined;
}

export function ContentCard({
  href,
  label,
  media,
  aspect = "aspect-[16/9]",
  sizes,
  mediaOverlay,
  mediaSlot,
  title,
  eyebrow,
  children,
}: {
  href: string;
  label: string;
  media?: CardMedia;
  aspect?: string;
  sizes?: string;
  mediaOverlay?: React.ReactNode;
  mediaSlot?: React.ReactNode;
  title: string;
  eyebrow?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <article className="group flex">
      <div className="card-frame flex w-full flex-col">
        <Link
          href={href}
          className={`relative block overflow-hidden bg-white/[0.03] ${aspect}`}
          aria-label={label}
        >
          {mediaSlot ?? <CardImage media={media} sizes={sizes} />}

          {mediaOverlay}
        </Link>

        <div className="relative flex flex-1 flex-col gap-2.5 p-5">
          {eyebrow}

          <h2 className="font-sans text-lg leading-snug font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright">
            <Link href={href}>{title}</Link>
          </h2>

          {children}
        </div>
      </div>
    </article>
  );
}

export function CardImage({ media, sizes }: { media?: CardMedia; sizes?: string }) {
  if (!media?.src) {
    return (
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-accent-gold/12 to-transparent"
      />
    );
  }

  return (
    <CardPicture src={media.src} alt={media.alt ?? ""} sizes={sizes} />
  );
}
