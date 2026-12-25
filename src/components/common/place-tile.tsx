import { CardPicture } from "@/components/common/card-picture";
import { Link } from "@/components/ui/link";

/** A world to step into: its picture, with the name over the lower edge. */
export function PlaceTile({
  href,
  title,
  image,
  sizes,
  isLarge = false,
  className = "",
}: {
  href: string;
  title: string;
  image: string | null;
  sizes: string;
  isLarge?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-card
      className={`group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background ${className}`}
    >
      <article className={`card-frame aspect-video ${isLarge ? "lg:aspect-auto lg:h-full" : ""}`}>
        <CardPicture src={image} alt={title} sizes={sizes} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
        />
        <h3
          className={`absolute inset-x-0 bottom-0 font-sans leading-snug font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright ${
            isLarge ? "p-4 text-xl md:p-6 md:text-3xl" : "p-3 text-body md:p-4 md:text-lg"
          }`}
        >
          <bdi>{title}</bdi>
        </h3>
      </article>
    </Link>
  );
}
