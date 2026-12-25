"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/components/ui/link";
import { ArrowIcon, ChevronIcon } from "@/components/ui/icon";
import type { LegendCategory } from "@/types/database";
import { categoryLabel } from "@/i18n/taxonomy";
import { goBackWithinSite } from "@/lib/layout/go-back";

type Crumb = { label: string; href?: string };

/** Takes the header's place on pages that give the whole screen to their subject. */
export function Breadcrumbs({
  category,
  subCategory,
  name,
  worldHref,
}: {
  category: LegendCategory;
  subCategory: string | null;
  name: string;
  worldHref?: string;
}) {
  const locale = useLocale();
  const t = useTranslations();
  const world = subCategory?.trim() || categoryLabel(locale, category);

  const crumbs: Crumb[] = [
    { label: t("common.home"), href: "/" },
    { label: world, href: worldHref },
    { label: name },
  ];

  return (
    <nav
      aria-label={t("breadcrumbs.nav")}
      className="absolute inset-x-0 top-0 z-20 pt-4 md:pt-6"
    >
      <div className="page-container flex items-center gap-2.5">
        <Link
          href={worldHref ?? "/"}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            if (goBackWithinSite()) event.preventDefault();
          }}
          aria-label={t("breadcrumbs.back")}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/55 text-white transition-colors duration-200 hover:bg-accent-gold hover:text-black"
        >
          <ArrowIcon direction={locale === "ar" ? "right" : "left"} className="h-5 w-5" />
        </Link>
        <ol className="flex min-h-11 min-w-0 items-center gap-2 rounded-full bg-black/55 px-4 text-caption font-medium">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={i} className="flex min-w-0 items-center gap-2">
                {i > 0 && (
                  <ChevronIcon direction={locale === "ar" ? "left" : "right"} className="h-3 w-3 shrink-0 text-neutral-300" />
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="truncate rounded-md text-neutral-200 transition-colors duration-300 hover:text-accent-gold"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={`truncate ${isLast ? "font-bold text-white" : "text-neutral-300/90"}`}
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
