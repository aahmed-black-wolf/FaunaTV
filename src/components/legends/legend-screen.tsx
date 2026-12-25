"use client";

import { useMemo } from "react";
import { buildLegendPage } from "@/lib/legends/legend-page";
import type { RawLegendData } from "@/types/catalog";
import { videoSourceUrl, videoThumbnail } from "@/lib/catalog/video-source";
import { BRAND_ACCENT } from "@/lib/constants";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LegendHero } from "./legend-hero";
import { LegendQuickFacts } from "./legend-quick-facts";
import { LegendStory } from "./legend-story";
import { LegendGallery } from "./legend-gallery";
import { LegendTimeline } from "./legend-timeline";
import { LegendVideoTheatre } from "./legend-video-theatre";
import { useLocale } from "next-intl";
import { useSessionSeed } from "@/hooks/common/use-session-seed";
import { useTrackLegendView } from "@/hooks/legends/use-track-activity";
import type { ChromeNav } from "@/lib/layout/chrome";
import { LegendRelated } from "./legend-related";

function PageAmbient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-amber-950/15 via-transparent to-transparent" />
    </div>
  );
}

function HorizonSeam() {
  return (
    <div className="relative h-20 w-full overflow-hidden md:h-28" aria-hidden="true">
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-10">
        <path
          d="M0,160 Q180,120 360,150 T720,140 T1080,155 T1440,145 L1440,200 L0,200 Z"
          fill={BRAND_ACCENT}
        />
      </svg>
    </div>
  );
}

export function LegendScreen({
  data,
  chrome,
}: {
  data: RawLegendData;
  chrome: ChromeNav;
}) {
  const locale = useLocale();
  const seed = useSessionSeed();
  const { legend, videos, chapters, timeline, related } = useMemo(
    () => buildLegendPage(data, locale, seed),
    [data, locale, seed]
  );
  useTrackLegendView(legend.id);
  const worldBanner = legend.sub_category
    ? chrome.worlds.find((world) => world.title === legend.sub_category)
    : undefined;

  return (
    <div className="relative min-h-screen">
      <PageAmbient />
      <Header chrome={chrome} />

      <main className="relative z-10">
        <div className="relative">
          <Breadcrumbs
            category={legend.category}
            subCategory={legend.sub_category}
            name={legend.name}
            worldHref={worldBanner?.href}
          />
          <LegendHero
            legend={legend}
            hasVideos={videos.length > 0}
            hasChapters={chapters.length > 0}
            videoPosterUrl={
              videos[0]
                ? videoThumbnail(videoSourceUrl(videos[0]), videos[0].poster_url)
                : null
            }
          />
        </div>

        <LegendQuickFacts legend={legend} />
        <HorizonSeam />

        <LegendStory descText={legend.desc_text} chapters={chapters} />
        <LegendGallery chapters={chapters} />
        <LegendTimeline timeline={timeline} />
        <LegendVideoTheatre
          videos={videos}
          fallbackImage={legend.backdrop_image_url || legend.card_image_url}
        />

        <LegendRelated items={related} />
      </main>

      <div className="relative">
        <Footer chrome={chrome} />
      </div>
    </div>
  );
}
