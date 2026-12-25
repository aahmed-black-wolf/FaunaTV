"use client";

import { useState } from "react";
import { CardArtwork } from "./card-artwork";

/** A picture may lose this much of its width or height to fill its box; past that it is shown whole. */
const MIN_VISIBLE = 0.8;

/**
 * The picture of a card, filling its positioned parent. Photos close to the box's shape fill it.
 * The others (portraits, squares, panoramas) are shown whole over a blurred copy of themselves.
 */
export function CardPicture({
  src,
  alt,
  sizes,
  alwaysFill = false,
}: {
  src: string | null | undefined;
  alt: string;
  sizes?: string;
  /** For video thumbnails, whose files often carry black bars that filling the box hides. */
  alwaysFill?: boolean;
}) {
  const [wholeSrc, setWholeSrc] = useState<string | null>(null);
  const showWhole = Boolean(src) && wholeSrc === src;

  return (
    <>
      {showWhole && (
        <CardArtwork
          src={src}
          alt=""
          fill
          sizes={sizes}
          loading="lazy"
          className="scale-125 object-cover opacity-80 blur-xl"
        />
      )}
      <CardArtwork
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading="lazy"
        onLoad={({ currentTarget: image }) => {
          if (alwaysFill || !image.naturalHeight || !image.offsetHeight) return;
          const picture = image.naturalWidth / image.naturalHeight;
          const box = image.offsetWidth / image.offsetHeight;
          if (Math.min(picture / box, box / picture) < MIN_VISIBLE) setWholeSrc(src ?? null);
        }}
        className={`transition-transform duration-500 ease-[var(--ease-cine)] ${
          showWhole ? "object-contain" : "object-cover group-hover:scale-105"
        }`}
      />
    </>
  );
}
