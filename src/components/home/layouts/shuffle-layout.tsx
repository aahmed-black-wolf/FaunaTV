"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { NameCard } from "./name-card";
import type { Slot } from "./slot";

const HAND = 8;

/** A hand of eight to look over, and a button that deals the next eight. */
export function ShuffleLayout({ items }: { items: Slot[] }) {
  const [start, setStart] = useState(0);
  const t = useTranslations("home");
  const canDeal = items.length > HAND;
  const hand = canDeal
    ? Array.from({ length: HAND }, (_, index) => items[(start + index) % items.length])
    : items;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {hand.map((item, index) => (
          <li key={item?.id ?? index} className={item ? "deal-in" : ""} style={{ animationDelay: `${index * 35}ms` }}>
            <NameCard item={item} sizes="(min-width: 1024px) 330px, 50vw" />
          </li>
        ))}
      </ul>
      {canDeal && (
        <div className="mt-6 flex justify-center">
          <Button
            variant="secondary"
            onClick={() => setStart((value) => (value + HAND) % items.length)}
            disabled={hand.includes(null)}
          >
            {t("dealMore")}
          </Button>
        </div>
      )}
    </>
  );
}
