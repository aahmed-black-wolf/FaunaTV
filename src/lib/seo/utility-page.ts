import type { Metadata } from "next";
import type ar from "../../../messages/ar.json";
import { translatorFor } from "@/i18n/translator";
import type { Locale } from "@/i18n/routing";
import { localizedPath } from "./site";

type UtilityPage = keyof (typeof ar)["pageTitles"];

export function utilityPageMetadata(
  locale: Locale,
  page: UtilityPage,
  path: string
): Metadata {
  return {
    title: translatorFor(locale)(`pageTitles.${page}`),
    robots: { index: false, follow: true },
    alternates: { canonical: localizedPath(path, locale) },
  };
}
