"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { useSessionSeed } from "@/hooks/common/use-session-seed";
import type { HomeShelf, HomeShelfItem, HomeShelfResponse } from "@/lib/home/shelf";
import { hashSalt, seededShuffle, shuffleTail } from "@/lib/randomize";

async function fetchShelf(locale: string, id: string): Promise<HomeShelfItem[]> {
  const response = await fetch(`/api/home/${locale}/${encodeURIComponent(id)}`);
  if (!response.ok) throw new Error(`Home shelf ${id}: ${response.status}`);
  return ((await response.json()) as HomeShelfResponse).items;
}

/** Requests a home row once `enabled`, then varies its order for this visit. */
export function useHomeShelf(
  { id, order, count }: Pick<HomeShelf, "id" | "order" | "count">,
  enabled: boolean
) {
  const locale = useLocale();
  const seed = useSessionSeed();
  const { data, isError, refetch } = useQuery({
    queryKey: ["home-shelf", locale, id],
    queryFn: () => fetchShelf(locale, id),
    enabled,
  });

  const items = useMemo(() => {
    if (!data) return undefined;
    // The page and the cards are cached apart: a newer list must not outgrow the space held for it.
    const cards = data.slice(0, count);
    if (order === "fixed") return cards;
    const salt = hashSalt(id);
    return order === "shuffled"
      ? seededShuffle(cards, seed, salt)
      : shuffleTail(cards, (item) => Boolean(item.featured), seed, salt);
  }, [data, order, count, seed, id]);

  return { items, isError, retry: refetch };
}
