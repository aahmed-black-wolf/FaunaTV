import Image from "next/image";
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
    <article className="luxe-card group relative flex flex-col overflow-hidden rounded-[22px] transition-[transform,box-shadow] duration-700 ease-cine hover:-translate-y-2">

      <Link
        href={href}
        className={`relative m-2 mb-0 block overflow-hidden rounded-[16px] bg-white/[0.03] ${aspect}`}
        aria-label={label}
      >
        {mediaSlot ?? <CardImage media={media} sizes={sizes} />}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"
        />

        {mediaOverlay}
      </Link>

      <div className="relative flex flex-1 flex-col gap-3 p-5 pt-4">
        <span aria-hidden="true" className="block h-px w-8 bg-gradient-to-r from-accent-gold to-transparent transition-[width] duration-700 ease-cine group-hover:w-16 rtl:bg-gradient-to-l" />
        {eyebrow}

        <h2 className="font-heading text-h4 font-bold leading-heading text-white transition-colors duration-300 group-hover:text-accent-gold-bright">
          <Link href={href}>{title}</Link>
        </h2>

        {children}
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
    <Image
      src={media.src}
      alt={media.alt ?? ""}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-[1200ms] ease-cine group-hover:scale-[1.07]"
    />
  );
}
