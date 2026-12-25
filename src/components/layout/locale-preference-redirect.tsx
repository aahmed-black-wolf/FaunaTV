"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { useLocaleStore } from "@/state/ui/locale-state";
import { localizePathname } from "@/i18n/href";

export function LocalePreferenceRedirect({ locale }: { locale: Locale }) {
  const router = useRouter();

  useEffect(() => {
    const { preferred } = useLocaleStore.getState();
    if (!preferred || preferred === locale) return;

    const { pathname, search, hash } = window.location;
    router.replace(`${localizePathname(pathname, preferred)}${search}${hash}`);
  }, [locale, router]);

  return null;
}
