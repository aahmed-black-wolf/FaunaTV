"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT } from "@/lib/constants";
import { adsAllowedOnPath } from "@/lib/seo/content-quality";

const SCRIPT_ID = "adsense-loader";

/**
 * AdSense puts its own scripts at the top of <head>. Loading it from an effect keeps those out
 * until React has hydrated, otherwise React mistakes them for the scripts it rendered.
 * Checked again on every page: a visit can start on a page without ads and move on to one with them.
 */
export function AdsenseLoader() {
  const pathname = usePathname();

  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robots && /noindex/i.test(robots.content)) return;
    if (!adsAllowedOnPath(pathname)) return;

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    document.head.appendChild(script);
  }, [pathname]);

  return null;
}
