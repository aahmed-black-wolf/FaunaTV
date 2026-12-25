"use client";

import { useTranslations } from "next-intl";
import { ShelfLayout } from "@/components/home/layouts/shelf-layout";
import { Button } from "@/components/ui/button";
import { useNearViewport } from "@/hooks/common/use-near-viewport";
import { useHomeShelf } from "@/hooks/home/use-home-shelf";
import type { HomeShelf } from "@/lib/home/shelf";

/** Asks for its cards only when the visitor comes near, and holds their place until then. */
export function LazyShelf({ shelf }: { shelf: HomeShelf }) {
  const { ref, isNear } = useNearViewport<HTMLDivElement>();
  const { items, isError, retry } = useHomeShelf(shelf, isNear);
  const t = useTranslations("home");

  return (
    <div ref={ref} aria-busy={isNear && !items && !isError}>
      {isError && !items ? (
        <div role="alert" className="flex flex-wrap items-center gap-4 rounded-2xl bg-white/[0.05] p-5">
          <p className="text-body text-neutral-300">{t("shelfError")}</p>
          <Button variant="ghost" size="sm" onClick={() => retry()}>
            {t("shelfRetry")}
          </Button>
        </div>
      ) : (
        <ShelfLayout shelf={shelf} items={items} />
      )}
    </div>
  );
}
