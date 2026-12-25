"use client";

import { useState } from "react";
import type { ImageProps } from "next/image";
import { SkeletonImage } from "./skeleton-image";
import { needsUnoptimized } from "@/lib/images/image-source";

export function CardArtwork({
  src,
  alt,
  ...props
}: Omit<ImageProps, "src" | "unoptimized" | "onError"> & { src: string | null | undefined }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgb(var(--accent-gold-rgb)/0.14),transparent_65%)]"
      />
    );
  }

  return (
    <SkeletonImage
      {...props}
      src={src}
      alt={alt}
      unoptimized={needsUnoptimized(src)}
      onError={() => setFailedSrc(src)}
    />
  );
}
