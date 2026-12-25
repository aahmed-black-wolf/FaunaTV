"use client";

import { proxiedMediaUrl } from "./media-proxy";

const MAX_WIDTH = 2500;

export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  return proxiedMediaUrl(src, { width: Math.min(width, MAX_WIDTH), quality: quality ?? 75 });
}
