import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { translatorFor } from "@/i18n/translator";
import { SITE_NAME } from "@/lib/seo/site";

export function unavailableMetadata(locale: Locale): Metadata {
  return {
    title: { absolute: `${translatorFor(locale)("contentUnavailable.title")} | ${SITE_NAME[locale]}` },
    robots: { index: false, follow: true },
  };
}
