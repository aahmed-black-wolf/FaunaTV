"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LinkButton } from "@/components/ui/button";
import { SlotPicture, TextBar, type Slot } from "./slot";

/** Pick a face to meet its owner: a large portrait with the story's opening line. */
export function SpotlightLayout({ items, label }: { items: Slot[]; label: string }) {
  const [pickedId, setPickedId] = useState<string | null>(null);
  const t = useTranslations("home");
  const active = items.find((item) => item?.id === pickedId) ?? items[0];

  return (
    <div className="card-frame grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="relative aspect-video overflow-hidden lg:h-full lg:w-full">
        <SlotPicture key={active?.id} item={active} sizes="(min-width: 1024px) 840px, 100vw" />
      </div>

      <div className="flex flex-col justify-between gap-6 p-5 md:p-7">
        <div aria-live="polite">
          <h3 className="line-clamp-1 font-heading text-3xl leading-normal font-black text-white md:text-4xl md:leading-normal">
            {active ? <bdi>{active.title}</bdi> : <TextBar width="w-1/2" />}
          </h3>
          <p className="text-caption font-semibold text-accent-gold">
            {active ? active.meta : <TextBar width="w-1/4" />}
          </p>
          <p className="mt-3 line-clamp-3 min-h-[3lh] text-body leading-relaxed text-neutral-200">
            {active ? active.text : <TextBar width="w-full" />}
          </p>
          <div className="mt-4 h-11">
            {active && (
              <LinkButton href={active.href} size="sm">
                {t("meetLegend")}
              </LinkButton>
            )}
          </div>
        </div>

        <div role="group" aria-label={label} className="grid grid-cols-4 gap-2.5">
          {items.map((item, index) =>
            item ? (
              <button
                key={item.id}
                type="button"
                onClick={() => setPickedId(item.id)}
                aria-pressed={item === active}
                aria-label={item.title}
                title={item.title}
                className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-white ${
                  item === active ? "ring-2 ring-accent-gold" : "opacity-60 hover:opacity-100"
                }`}
              >
                <SlotPicture item={{ ...item, alt: "" }} sizes="120px" isVideo />
              </button>
            ) : (
              <span key={index} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <SlotPicture item={null} sizes="120px" />
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
