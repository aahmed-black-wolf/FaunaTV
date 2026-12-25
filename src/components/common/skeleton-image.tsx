"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * An image with a shimmering placeholder in its box until it arrives. The placeholder sits behind
 * the picture, so the picture itself never waits for JavaScript to be seen.
 *
 * The parent must be positioned and must already have its size.
 */
export function SkeletonImage({
  placeholderClassName = "",
  onLoad,
  onError,
  alt,
  ...props
}: ImageProps & { placeholderClassName?: string }) {
  const [settledSrc, setSettledSrc] = useState<ImageProps["src"] | null>(null);

  return (
    <>
      {settledSrc !== props.src && (
        <span aria-hidden="true" className={`image-skeleton ${placeholderClassName}`} />
      )}
      <Image
        {...props}
        alt={alt}
        onLoad={(event) => {
          setSettledSrc(props.src);
          onLoad?.(event);
        }}
        onError={(event) => {
          setSettledSrc(props.src);
          onError?.(event);
        }}
      />
    </>
  );
}
