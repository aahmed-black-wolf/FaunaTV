import "server-only";
import { createTranslator } from "next-intl";
import ar from "../../messages/ar.json";
import en from "../../messages/en.json";
import type { Locale } from "./routing";

/** Arabic is the source of truth: `tsc` fails here when English misses a key. */
const MESSAGES: Record<Locale, typeof ar> = { ar, en };

/** For server code that runs outside a component, where next-intl hooks are unavailable. */
export function translatorFor(locale: Locale) {
  return createTranslator({ locale, messages: MESSAGES[locale] });
}
