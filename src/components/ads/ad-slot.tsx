"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT } from "@/lib/constants";
import { adsAllowedOnPath } from "@/lib/seo/content-quality";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export const AD_SLOTS = {
  inContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT ?? "",
  endOfContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_END_OF_CONTENT ?? "",
  footer: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER ?? "",
} as const;

export type AdSlotName = keyof typeof AD_SLOTS;

export function AdSlot({
  slot,
  className = "",
}: {
  slot: AdSlotName;
  className?: string;
}) {
  const pathname = usePathname() ?? "/";
  const slotId = adsAllowedOnPath(pathname) ? AD_SLOTS[slot] : "";
  const pushed = useRef(false);

  useEffect(() => {
    if (!slotId || pushed.current) return;
    pushed.current = true;
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
  }, [slotId]);

  if (!slotId) return null;

  return (
    <aside
      aria-label="advertisement"
      className={`my-10 flex min-h-[280px] w-full items-center justify-center overflow-hidden has-[ins[data-ad-status=unfilled]]:hidden md:my-14 ${className}`}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}