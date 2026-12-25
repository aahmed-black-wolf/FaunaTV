"use client";

import { useLocale, useTranslations } from "next-intl";
import { ImmersiveHero } from "@/components/common/immersive-hero";
import { Localized } from "@/components/common/localized";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { PlayIcon } from "@/components/ui/icon";
import type { LegendPageData } from "@/lib/legends/legend-page";

const ARABIC_LETTER = /[\u0600-\u06FF]/;

export function LegendHero({
  legend,
  hasVideos,
  hasStory,
  breadcrumbs,
}: {
  legend: LegendPageData["legend"];
  hasVideos: boolean;
  hasStory: boolean;
  breadcrumbs: React.ReactNode;
}) {
  const t = useTranslations("legendPage");
  const locale = useLocale();
  // Many Arabic records still carry an English badge, which reads as noise in an Arabic page.
  const showBadge = legend.badge && (locale === "en" || ARABIC_LETTER.test(legend.badge));

  return (
    <ImmersiveHero
      image={legend.backdrop_image_url || legend.card_image_url}
      alt={legend.name}
      top={breadcrumbs}
    >
      <h1 className="max-w-3xl font-heading text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.1] font-black text-white">
        <Localized locale={locale} en={legend.name_en}>
          <bdi>{legend.name}</bdi>
        </Localized>
      </h1>

      {legend.title && (
        <p className="mt-2 max-w-xl text-lg leading-relaxed font-semibold text-white md:text-xl">
          <Localized locale={locale} en={legend.title_en}>
            {legend.title}
          </Localized>
        </p>
      )}

      {showBadge && (
        <Badge tone="neutral" className="mt-3">
          <Localized locale={locale} en={legend.badge_en}>
            {legend.badge}
          </Localized>
        </Badge>
      )}

      {legend.quote && (
        <blockquote className="mt-3 text-body leading-body text-pretty text-neutral-200 [text-shadow:0_1px_10px_rgb(0_0_0/0.9)] md:text-lede">
          <Localized locale={locale} en={legend.quote_en}>
            {legend.quote}
          </Localized>
        </blockquote>
      )}

      {(hasVideos || hasStory) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {hasVideos && (
            <LinkButton href="#theatre" className="max-sm:flex-1 max-sm:px-4">
              <PlayIcon className="h-3.5 w-3.5" />
              {t("watchDocumentary")}
            </LinkButton>
          )}
          {hasStory && (
            <LinkButton href="#story" variant="secondary" className="max-sm:flex-1 max-sm:px-4">
              {t("readFullStory")}
            </LinkButton>
          )}
        </div>
      )}
    </ImmersiveHero>
  );
}
