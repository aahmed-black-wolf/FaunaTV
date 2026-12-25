import type { Locale } from "@/i18n/routing";
import { toCard, type LegendCardRow } from "./card-projection";

export type HeroLegend = {
  id: string;
  name: string;
  quote: string;
  image: string;
  href: string;
  hasVideo: boolean;
};

const HERO_SIZE = 5;

/** Legends whose photos hold up at full screen, strongest first. Missing ones fall back to featured legends. */
const HERO_PICKS = ["mr-t", "machli-tiger", "cecil-lion", "druid-peak-pack", "notch-boys-coalition"];

/** Ignores the visitor's shuffle seed, so the server and the browser agree on the first screen. */
export function pickHeroLegends(
  legends: LegendCardRow[],
  legendIdsWithVideo: ReadonlySet<string>,
  locale: Locale
): HeroLegend[] {
  const withPhoto = legends.filter((legend) => legend.card_image_url);
  const picked = HERO_PICKS.flatMap((slug) => withPhoto.find((legend) => legend.slug === slug) ?? []);
  const featured = withPhoto.filter((legend) => legend.is_featured && !picked.includes(legend));

  return [...picked, ...featured].slice(0, HERO_SIZE).map((legend) => {
    const card = toCard(legend, locale);
    return {
      id: card.id,
      name: card.title,
      quote: card.subtitle,
      image: card.image,
      href: card.href,
      hasVideo: legendIdsWithVideo.has(legend.id),
    };
  });
}
