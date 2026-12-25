"use client";

import { useMemo } from "react";
import { buildLegendPage } from "@/lib/legends/legend-page";
import type { RawLegendData } from "@/types/catalog";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LegendHero } from "./legend-hero";
import { LegendQuickFacts } from "./legend-quick-facts";
import { LegendStory } from "./legend-story";
import { LegendTimeline } from "./legend-timeline";
import { LegendVideoTheatre } from "./legend-video-theatre";
import { useLocale } from "next-intl";
import { useSessionSeed } from "@/hooks/common/use-session-seed";
import { useTrackLegendView } from "@/hooks/legends/use-track-activity";
import type { ChromeNav } from "@/lib/layout/chrome";
import { LegendRelated } from "./legend-related";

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

  const hasFacts = Object.keys(legend.stats ?? {}).length > 0;

  return (
    <div data-no-header className="relative min-h-screen">
      <main className="relative z-10">
        <LegendHero
          legend={legend}
          hasVideos={videos.length > 0}
          hasStory={Boolean(legend.desc_text) || chapters.length > 0}
          breadcrumbs={
            <Breadcrumbs
              category={legend.category}
              subCategory={legend.sub_category}
              name={legend.name}
              worldHref={worldBanner?.href}
            />
          }
        />
        <LegendVideoTheatre
          videos={videos}
          fallbackImage={legend.backdrop_image_url || legend.card_image_url}
          facts={hasFacts ? <LegendQuickFacts stats={legend.stats} /> : null}
        />
        <LegendStory descText={legend.desc_text} chapters={chapters} />
        <LegendTimeline timeline={timeline} />
        <LegendRelated items={related} />
      </main>

      <div className="relative">
        <Footer chrome={chrome} />
      </div>
    </div>
  );
}
