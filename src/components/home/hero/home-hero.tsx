"use client";

import { SkeletonImage } from "@/components/common/skeleton-image";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ImmersiveHero } from "@/components/common/immersive-hero";
import { LinkButton } from "@/components/ui/button";
import { PauseIcon, PlayIcon } from "@/components/ui/icon";
import { needsUnoptimized } from "@/lib/images/image-source";
import type { HeroLegend } from "@/lib/catalog/hero-legends";

const ROTATE_MS = 7000;

export function HomeHero({ legends }: { legends: HeroLegend[] }) {
  const t = useTranslations("hero");
  const [slide, setSlide] = useState<{ index: number; previous: number | null }>({
    index: 0,
    previous: null,
  });
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [preload, setPreload] = useState(false);

  const count = legends.length;
  const active = legends[slide.index];
  const next = (slide.index + 1) % count;

  const goTo = useCallback((index: number) => {
    setSlide((current) =>
      current.index === index ? current : { index, previous: current.index }
    );
  }, []);

  useEffect(() => {
    // The first photo loads alone; the second is fetched while the visitor looks at it.
    const timer = setTimeout(() => setPreload(true), ROTATE_MS / 2);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing || held || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const outOfSight = document.hidden || window.scrollY > window.innerHeight / 2;
      if (!outOfSight) goTo(next);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [playing, held, count, next, goTo]);

  const behind = [preload ? next : null, slide.previous]
    .filter((index, i, all) => index !== null && index !== slide.index && all.indexOf(index) === i)
    .map((index) => legends[index as number].image);

  const holdWhileInUse = {
    onPointerEnter: (event: React.PointerEvent) => setHeld(event.pointerType === "mouse"),
    onPointerLeave: () => setHeld(false),
    onFocus: (event: React.FocusEvent) => setHeld(event.target.matches(":focus-visible")),
    onBlur: () => setHeld(false),
  };

  return (
    <ImmersiveHero height="tall" image={active?.image} alt={active?.name ?? ""} behind={behind}>
      <h1 className="text-body font-semibold text-neutral-200 md:text-lg">{t("title")}</h1>

      {active && (
        <>
          <div aria-live={playing ? "off" : "polite"}>
            <h2 className="mt-2 max-w-3xl font-heading text-[clamp(2.75rem,1.6rem+5.4vw,6.5rem)] leading-[1.1] font-black text-white">
              <bdi>{active.name}</bdi>
            </h2>
            <p className="mt-3 text-body leading-body text-pretty text-neutral-200 [text-shadow:0_1px_10px_rgb(0_0_0/0.9)] md:text-lede">
              {active.quote}
            </p>
          </div>

          <div {...holdWhileInUse} className="mt-6 flex w-fit flex-wrap gap-3 max-sm:w-full">
            {active.hasVideo && (
              <LinkButton href={`${active.href}#theatre`} className="max-sm:flex-1 max-sm:px-4">
                <PlayIcon className="h-3.5 w-3.5" />
                {t("watchCta")}
              </LinkButton>
            )}
            <LinkButton
              href={`${active.href}#story`}
              variant="secondary"
              className="max-sm:flex-1 max-sm:px-4"
            >
              {t("readCta")}
            </LinkButton>
          </div>
        </>
      )}

      {legends.length > 1 && (
        <div
          {...holdWhileInUse}
          role="group"
          aria-label={t("pickLegend")}
          className="mt-7 flex w-fit items-center gap-2.5 md:gap-3"
        >
          {legends.map((legend, index) => {
            const isActive = index === slide.index;
            return (
              <button
                key={legend.id}
                type="button"
                onClick={() => goTo(index)}
                aria-pressed={isActive}
                aria-label={legend.name}
                className={`relative h-13 w-13 shrink-0 overflow-hidden rounded-xl outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background md:h-16 md:w-24 ${
                  isActive ? "ring-2 ring-accent-gold" : "opacity-60 hover:opacity-100"
                }`}
              >
                <SkeletonImage
                  src={legend.image}
                  alt=""
                  fill
                  sizes="96px"
                  unoptimized={needsUnoptimized(legend.image)}
                  className="object-cover object-[50%_25%]"
                />
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? t("pause") : t("resume")}
            className="flex h-11 w-9 shrink-0 items-center justify-center rounded-full text-neutral-300 outline-none transition-colors duration-300 hover:text-white focus-visible:ring-2 focus-visible:ring-white motion-reduce:hidden"
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      )}
    </ImmersiveHero>
  );
}
