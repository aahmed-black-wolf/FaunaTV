"use client";

import { Hero } from "@/components/home/hero/hero";
import { EditorialIntro } from "./editorial-intro";
import { HomeSections } from "@/components/home/sections/home-sections";
import { Footer } from "@/components/layout/footer";
import type { RawFeed } from "@/lib/catalog/build-feed";
import { useFeedView } from "@/hooks/catalog/use-feed-view";
import { useChromeNav } from "@/hooks/layout/use-chrome-nav";
import type { Locale } from "@/i18n/routing";

export function Home({
  feed: rawFeed,
  locale,
  articles,
}: {
  feed: RawFeed;
  locale: Locale;
  articles: React.ReactNode;
}) {
  const { legends, feed, stats } = useFeedView(rawFeed);
  const chrome = useChromeNav(feed, legends);

  return (
    <>
      <main id="top" className="relative z-10 flex-1">
        <Hero legends={legends} stats={stats} feed={feed} />
        <div className="relative -mt-4 md:-mt-6">
          <HomeSections legendsCount={legends.length} feed={feed} articles={articles} />
        </div>
        <EditorialIntro locale={locale} />
      </main>
      <div className="relative z-10">
        <Footer chrome={chrome} />
      </div>
    </>
  );
}
