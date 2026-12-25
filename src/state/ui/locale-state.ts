import { create } from "zustand";
import type { Locale } from "@/i18n/routing";

const STORAGE_KEY = "wl:lang";

function readStored(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "ar" || stored === "en" ? stored : null;
  } catch {
    return null;
  }
}

type LocaleStore = {
  /** The language the visitor chose explicitly. The page language comes from the URL. */
  preferred: Locale | null;
  setPreferred: (locale: Locale) => void;
};

export const useLocaleStore = create<LocaleStore>((set) => ({
  preferred: readStored(),
  setPreferred: (locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Storage can be blocked; the choice then lasts for this page load only.
    }
    set({ preferred: locale });
  },
}));
