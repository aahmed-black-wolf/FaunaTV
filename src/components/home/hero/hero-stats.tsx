"use client";

import { useTranslations } from "next-intl";

export function HeroStats({
  stats,
}: {
  stats: { legendsCount: number; documentariesCount: number; worldsCount: number };
}) {
  const labels = useTranslations("heroStats");
  const items = [
    { id: "legends", value: stats.legendsCount, label: labels("legends") },
    { id: "documentaries", value: stats.documentariesCount, label: labels("documentaries") },
    { id: "worlds", value: stats.worldsCount, label: labels("worlds") },
  ].filter((item) => item.value > 0);

  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-7 sm:gap-10">
      {items.map((item, i) => (
        <div key={item.id} className="flex items-center gap-7 sm:gap-10">
          {i > 0 && (
            <span aria-hidden="true" className="h-8 w-px bg-white/12 sm:h-9" />
          )}
          <div className="text-center">
            <div
              dir="ltr"
              className="font-heading text-h3 leading-none font-black text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]"
            >
              {item.value}
            </div>
            <div className="mt-2 text-nano font-semibold tracking-[0.14em] text-neutral-400 sm:text-micro">
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
