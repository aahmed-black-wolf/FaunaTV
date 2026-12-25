import { defineRouting } from "next-intl/routing";

/** Arabic URLs carry no prefix; the rewrites in next.config.ts map them to `/ar`. */
export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  localePrefix: "as-needed",
  localeCookie: false,
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
