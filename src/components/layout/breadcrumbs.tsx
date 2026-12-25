"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/components/ui/link";
import { ChevronIcon } from "@/components/ui/icon";
import type { LegendCategory } from "@/types/database";
import { categoryLabel } from "@/i18n/taxonomy";

type Crumb = { label: string; href?: string };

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
      className="absolute inset-x-0 top-0 z-20 px-6 pt-[92px] md:px-10"
    >
      <div className="mx-auto w-full max-w-[var(--page-max)]">
        <ol className="flex w-fit max-w-full items-center gap-2 rounded-full border border-edge bg-white/[0.04] px-4 py-2 text-caption font-medium">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={i} className="flex min-w-0 items-center gap-2">
                {i > 0 && (
                  <ChevronIcon direction="left" className="h-3 w-3 shrink-0 text-neutral-500" />
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="truncate rounded-md text-neutral-300/90 transition-colors duration-300 hover:text-accent-gold"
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
