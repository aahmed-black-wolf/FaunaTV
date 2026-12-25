"use client";

import { useTranslations } from "next-intl";
import type ar from "../../../messages/ar.json";

/** Turns the message keys of the auth schemas into text in the page language. */
export function useAuthErrors() {
  const t = useTranslations("auth.errors");
  return (key: string | undefined): string | undefined => {
    if (!key) return undefined;
    const known = key as keyof (typeof ar)["auth"]["errors"];
    return t.has(known) ? t(known) : t("generic");
  };
}
