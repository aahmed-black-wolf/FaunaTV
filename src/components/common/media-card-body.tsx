import { CardPicture } from "./card-picture";

/** Picture on top, words underneath: titles stay readable whatever the photo looks like. */
export function MediaCardBody({
  title,
  subtitle,
  excerpt,
  image,
  alt,
  sizes,
  isActive = false,
  isVideo = false,
  overlay,
}: {
  title: string;
  subtitle?: string;
  excerpt?: string;
  image?: string | null;
  alt?: string;
  sizes: string;
  isActive?: boolean;
  isVideo?: boolean;
  overlay?: React.ReactNode;
}) {
  return (
    <article className="card-frame h-full" data-active={isActive}>
      <div className="relative aspect-video overflow-hidden">
        <CardPicture src={image} alt={alt ?? title} sizes={sizes} alwaysFill={isVideo} />
        {overlay}
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 font-sans text-base leading-snug font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright">
          <bdi>{title}</bdi>
        </h3>
        {subtitle && (
          <p className="mt-1 truncate text-caption text-neutral-400">
            <bdi>{subtitle}</bdi>
          </p>
        )}
        {excerpt && (
          <p className="mt-1.5 line-clamp-2 text-caption leading-relaxed text-neutral-400">{excerpt}</p>
        )}
      </div>
    </article>
  );
}
