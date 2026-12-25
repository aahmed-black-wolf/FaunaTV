"use client";

import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/images/image-source";
import { Link } from "@/components/ui/link";
import { Badge } from "@/components/ui/badge";
import { PlayIcon } from "@/components/ui/icon";
import type { LegendPageData } from "@/lib/legends/legend-page";
import { getLegendTheme, type WorldTheme } from "@/lib/catalog/world-theme";
import { Localized } from "@/components/common/localized";

const CONTAINER = "wide-container";

function HeroCopy({
  legend,
  hasVideos,
  hasChapters,
}: {
  legend: LegendPageData["legend"];
  hasVideos: boolean;
  hasChapters: boolean;
}) {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <div>
      {legend.badge && (
        <div className="animate-fade-up">
          <Badge className="font-heading">
            <Localized locale={locale} en={legend.badge_en}>
              {legend.badge}
            </Localized>
          </Badge>
        </div>
      )}

      <h1 className="mt-5 font-heading text-[clamp(2.5rem,1.4rem+4.5vw,5.5rem)] leading-[1.08] font-black tracking-[-0.02em]">
        <Localized locale={locale} en={legend.name_en} className="text-silk">
          {legend.name}
        </Localized>
      </h1>

      {legend.title && (
        <p className="animate-fade-up text-luxe mt-4 max-w-xl text-lg leading-relaxed font-bold [animation-delay:150ms] md:text-2xl">
          <Localized locale={locale} en={legend.title_en}>
            {legend.title}
          </Localized>
        </p>
      )}

      {legend.quote && (
        <div className="animate-fade-up mt-8 flex items-start gap-4 [animation-delay:230ms]">
          <span
            aria-hidden="true"
            className="mt-1 h-16 w-px shrink-0 bg-gradient-to-b from-accent-gold via-accent-gold/35 to-transparent"
          />
          <blockquote className="relative max-w-xl">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-7 -start-1 font-heading text-7xl leading-none text-accent-gold/20"
            >
              &rdquo;
            </span>
            <p className="relative text-lg leading-relaxed font-semibold text-accent-gold italic md:text-xl">
              <Localized locale={locale} en={legend.quote_en}>
                {legend.quote}
              </Localized>
            </p>
          </blockquote>
        </div>
      )}

      {(hasVideos || hasChapters) && (
        <div className="animate-fade-up mt-9 flex flex-wrap gap-3.5 [animation-delay:310ms]">
          {hasVideos && (
            <Link
              href="#theatre"
              className="btn-luxe group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-extrabold transition-transform duration-500 ease-[var(--ease-cine)] hover:scale-[1.03] active:scale-[0.985]"
            >
              <PlayIcon className="h-3.5 w-3.5" />
              {t("legendPage.watchDocumentary")}
            </Link>
          )}
          {hasChapters && (
            <Link
              href="#story"
              className="btn-ghost-luxe group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-[13px] text-sm font-bold transition-colors duration-500 active:scale-[0.985]"
            >
              {t("legendPage.readFullStory")}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function Atmosphere({ theme }: { theme: WorldTheme }) {
  const tintStyle = { "--world-tint": theme.tint } as CSSProperties;
  return (
    <>
      <div className="world-atmosphere absolute inset-0" style={tintStyle} aria-hidden="true" />
      <div
        aria-hidden="true"
        style={tintStyle}
        className="world-glow pointer-events-none absolute top-1/4 left-1/2 h-[380px] w-[560px] -translate-x-1/2 rounded-full"
      />
    </>
  );
}

function BackdropHero({
  legend,
  image,
  theme,
  hasVideos,
  hasChapters,
  onPosterClick,
}: {
  legend: LegendPageData["legend"];
  image: string;
  theme: WorldTheme;
  hasVideos: boolean;
  hasChapters: boolean;
  onPosterClick?: () => void;
}) {
  const t = useTranslations();

  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[80vh] min-h-[580px] w-full overflow-hidden md:h-[88vh]">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt=""
            fill
            priority
            sizes="100vw"
            className={`scale-[1.06] object-cover ${onPosterClick ? "transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-[1.09]" : ""}`}
          />
        </div>
        <Atmosphere theme={theme} />

        {onPosterClick && (
          <button
            type="button"
            onClick={onPosterClick}
            aria-label={t("legendPage.watchDocumentary")}
            className="group absolute inset-0 z-10 h-full w-full cursor-pointer"
          >
            <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#f6e3b8] via-[#d9b778] to-[#b48b4f] text-[#120e07] shadow-[0_14px_40px_-10px_rgb(var(--accent-gold-rgb)/0.8)] transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-110">
                <PlayIcon className="h-5 w-5 translate-x-[2px]" />
              </span>
              <span className="rounded-full border border-edge-strong bg-black/40 px-4 py-1.5 text-micro font-bold tracking-[0.1em] text-white/90 opacity-0 transition-opacity duration-500 ease-[var(--ease-cine)] group-hover:opacity-100">
                {t("legendPage.watchDocumentary")}
              </span>
            </span>
          </button>
        )}
      </div>

      <div className={`${CONTAINER} relative z-20 -mt-32 pb-14 md:-mt-40 md:pb-20`}>
        <div className="grid gap-8 md:grid-cols-[260px_1fr] md:items-end lg:grid-cols-[300px_1fr]">
          <div className="relative mx-auto w-52 md:mx-0 md:w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute glow-gold -inset-12 -z-10"
            />
            <div className="relative aspect-[2/3] overflow-hidden rounded-[1.75rem] shadow-[0_35px_80px_-18px_rgba(0,0,0,0.9),0_0_60px_-20px_rgb(var(--accent-gold-rgb)/0.45)]">
              <div aria-hidden="true" className="luxe-edge pointer-events-none absolute inset-0 z-10" />
              <Image
                src={legend.card_image_url}
                unoptimized={needsUnoptimized(legend.card_image_url)}
                alt={legend.name}
                fill
                priority
                sizes="(min-width: 768px) 300px, 208px"
                className="object-cover"
              />
            </div>
          </div>
          <HeroCopy legend={legend} hasVideos={hasVideos} hasChapters={hasChapters} />
        </div>
      </div>
    </section>
  );
}

function PortraitHero({
  legend,
  theme,
  hasVideos,
  hasChapters,
}: {
  legend: LegendPageData["legend"];
  theme: WorldTheme;
  hasVideos: boolean;
  hasChapters: boolean;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={legend.card_image_url}
          unoptimized={needsUnoptimized(legend.card_image_url)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover opacity-45 blur-[2px]"
        />
      </div>
      <Atmosphere theme={theme} />

      <div
        className={`${CONTAINER} relative z-20 grid min-h-[92vh] items-center gap-10 py-24 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16 lg:grid-cols-[380px_1fr]`}
      >
        <div className="relative mx-auto w-56 sm:w-64 md:mx-0 md:w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute glow-gold -inset-14 -z-10"
          />
          <div className="relative aspect-[2/3] overflow-hidden rounded-[1.75rem] shadow-[0_45px_100px_-22px_rgba(0,0,0,0.9),0_0_60px_-20px_rgb(var(--accent-gold-rgb)/0.45)]">
              <div aria-hidden="true" className="luxe-edge pointer-events-none absolute inset-0 z-10" />
            <Image
              src={legend.card_image_url}
              unoptimized={needsUnoptimized(legend.card_image_url)}
              alt={legend.name}
              fill
              priority
              sizes="(min-width: 768px) 380px, 256px"
              className="object-cover"
            />
          </div>
        </div>
        <HeroCopy legend={legend} hasVideos={hasVideos} hasChapters={hasChapters} />
      </div>
    </section>
  );
}

export function LegendHero({
  legend,
  hasVideos,
  hasChapters,
  videoPosterUrl,
}: {
  legend: LegendPageData["legend"];
  hasVideos: boolean;
  hasChapters: boolean;
  videoPosterUrl: string | null;
}) {
  const theme = getLegendTheme(legend.category, legend.sub_category);

  if (legend.backdrop_image_url) {
    return (
      <BackdropHero
        legend={legend}
        image={legend.backdrop_image_url}
        theme={theme}
        hasVideos={hasVideos}
        hasChapters={hasChapters}
      />
    );
  }

  if (videoPosterUrl) {
    return (
      <BackdropHero
        legend={legend}
        image={videoPosterUrl}
        theme={theme}
        hasVideos={hasVideos}
        hasChapters={hasChapters}
        onPosterClick={() =>
          document.getElementById("theatre")?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      />
    );
  }

  return (
    <PortraitHero legend={legend} theme={theme} hasVideos={hasVideos} hasChapters={hasChapters} />
  );
}
