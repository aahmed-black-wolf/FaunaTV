"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import NextLink from "next/link";
import { LanguageFlag } from "./language-flag";
import { useLocaleStore } from "@/state/ui/locale-state";
import { localizePathname } from "@/i18n/href";
import type { Locale } from "@/i18n/routing";

/** One click moves the visitor to the same page in the other language. The flag shows where it leads. */
export function LanguageSwitcher() {
  const target: Locale = useLocale() === "ar" ? "en" : "ar";
  const setPreferred = useLocaleStore((state) => state.setPreferred);
  const t = useTranslations("header");
  const router = useRouter();
  const href = localizePathname(usePathname(), target);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setPreferred(target);
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    const { search, hash } = window.location;
    if (!search && !hash) return;
    event.preventDefault();
    router.push(`${href}${search}${hash}`);
  };

  return (
    <NextLink
      href={href}
      hrefLang={target}
      onClick={handleClick}
      aria-label={t("languageAria")}
      title={t("languageAria")}
      className="header-button flex w-11 justify-center"
    >
      <LanguageFlag code={target} className="h-7 w-7 drop-shadow-[0_3px_4px_rgb(0_0_0/0.55)]" />
    </NextLink>
  );
}
