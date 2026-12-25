"use client";

import { useTranslations } from "next-intl";
import { LegendsShowcase } from "./legends-showcase";
import { FeaturedDocumentary } from "./featured-documentary";
import { DiscoverChapter } from "./discover-chapter";
import { CategoryBanners } from "./category-banners";
import { NewestLegends } from "./newest-legends";
import { DocumentaryReel } from "./documentary-reel";
import { CategorySections } from "./category-sections";
import { KnowledgeHubs } from "./knowledge-hubs";
import { HomeCTA } from "./home-cta";
import { EmptyState } from "@/components/common/empty-state";
import { BrandDivider } from "@/components/brand/brand-divider";
import type { HomeFeed } from "@/lib/catalog/build-feed";

export function HomeSections({
  legendsCount,
  feed,
  articles,
}: {
  legendsCount: number;
  feed: HomeFeed;
  articles: React.ReactNode;
}) {
  const t = useTranslations();

  if (legendsCount === 0) {
    return <EmptyState title={t("home.emptyTitle")} message={t("home.emptyMessage")} />;
  }

  return (
    <div className="relative">
      <LegendsShowcase items={feed.legendaryIcons} />
      <FeaturedDocumentary items={feed.legendaryIcons} />
      <BrandDivider numeral="II" />
      <div className="defer-paint">
        <DiscoverChapter items={feed.mixedDiscover} />
      </div>
      <div className="defer-paint">
        <CategoryBanners banners={feed.categoryBanners} />
      </div>
      <div className="defer-paint">
        <NewestLegends items={feed.recentlyAdded} />
      </div>
      <div className="defer-paint">
        <CategorySections sections={feed.categorySections} />
      </div>
      <BrandDivider numeral="III" />
      <div className="defer-paint">
        <KnowledgeHubs />
      </div>
      <div className="defer-paint">
        <DocumentaryReel items={feed.documentaryShelf} />
      </div>
      {articles}
      <BrandDivider numeral="IV" />
      <div className="defer-paint">
        <HomeCTA legendsCount={legendsCount} />
      </div>
    </div>
  );
}
