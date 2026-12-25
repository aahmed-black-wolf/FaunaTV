"use client";

import { useLocale, useTranslations } from "next-intl";
import { PosterCard } from "@/components/common/poster-card";
import { Eyebrow } from "@/components/common/eyebrow";
import { Link } from "@/components/ui/link";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export function CategoryScreen({
  name,
  description,
  items,
}: {
  name: string;
  description: string | null;
  items: ShelfCardData[];
}) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <main className="page-container pt-32 pb-20 md:pt-40">
      <header className="glass-luxe luxe-page-head relative max-w-none overflow-hidden rounded-[2rem] px-6 py-12 md:px-14 md:py-16">
        <Eyebrow label={t("categoryPage.eyebrow")} />

        <h1 className="text-silk mt-6 font-heading text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-[1.12] font-black">
          {name}
        </h1>

        {description && (
          <p className="mt-4 text-body leading-[1.9] text-neutral-400">{description}</p>
        )}

        <div className="mt-6">
          {items.length > 0 && (
            <span className="text-caption text-neutral-500">
              {t("categoryPage.itemCount", {
                n: items.length,
                count: items.length.toLocaleString(locale === "ar" ? "ar-EG" : "en-US"),
              })}
            </span>
          )}
        </div>
      </header>

      {items.length === 0 ? (
        <div className="glass-luxe mt-14 rounded-[28px] px-6 py-20 text-center">
          <p className="font-heading text-lg font-black text-white">
            {t("categoryPage.emptyTitle")}
          </p>
          <p className="mx-auto mt-3 max-w-md text-caption leading-relaxed text-neutral-400">
            {t("categoryPage.emptyBody")}
          </p>
          <Link
            href="/"
            className="btn-ghost-luxe mt-7 inline-flex rounded-full px-6 py-2.5 text-caption font-bold transition-colors duration-300"
          >
            {t("categoryPage.backToHome")}
          </Link>
        </div>
      ) : (
        <ul className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((item) => (
            <li key={item.id}>
              <PosterCard item={item} variant="collection" />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
