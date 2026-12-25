import "server-only";

import { toCard, type LegendCardRow, type ShelfCardData } from "@/lib/catalog/card-projection";
import { pickText } from "@/i18n/pick";
import type { Locale } from "@/i18n/routing";
import type { LegendWorldLink, WorldRow } from "@/types/database";
import type { PostSummary } from "@/lib/db/articles";
import {
  readMarineDuels,
  readMarinePosts,
  readMarineSpecies,
  type OceanClade,
  type OceanDuel,
  type OceanSpecies,
} from "@/lib/db/ocean";
import { holdBriefly } from "@/lib/cache/hold-briefly";
import { safe } from "@/lib/cache/safe";
import { OCEAN_CATEGORY_SLUG } from "./marine";

export const OCEAN_CLADES: readonly OceanClade[] = [
  "cetaceans",
  "sharks",
  "mammals",
  "invertebrates",
  "seabirds",
  "reptiles",
  "fish",
];

export type OceanWorldDoorway = {
  id: string;
  title: string;
  cover: string | null;
  legendCount: number;
};

export type OceanWorld = {
  legends: ShelfCardData[];
  doorways: OceanWorldDoorway[];
  species: OceanSpecies[];
  duels: OceanDuel[];
  articles: PostSummary[];
  events: PostSummary[];
  extinct: PostSummary[];
  endangered: PostSummary[];
};

function oceanLegends(legends: LegendCardRow[]): LegendCardRow[] {
  return legends
    .filter((row) => row.category === OCEAN_CATEGORY_SLUG)
    .sort(
      (a, b) =>
        Number(b.is_featured) - Number(a.is_featured) ||
        (b.created_at ?? "").localeCompare(a.created_at ?? "")
    );
}

const MARINE_WORLD_THRESHOLD = 2 / 3;

export function marineDoorways(
  worlds: WorldRow[],
  links: LegendWorldLink[],
  legends: LegendCardRow[],
  locale: Locale
): OceanWorldDoorway[] {
  const categoryById = new Map(legends.map((legend) => [legend.id, legend.category]));

  const tally = new Map<string, { total: number; ocean: number }>();
  for (const link of links) {
    const category = categoryById.get(link.legend_id);
    if (!category) continue;
    const row = tally.get(link.world_id) ?? { total: 0, ocean: 0 };
    row.total += 1;
    if (category === OCEAN_CATEGORY_SLUG) row.ocean += 1;
    tally.set(link.world_id, row);
  }

  return worlds
    .map((world) => ({ world, counts: tally.get(world.id) }))
    .filter(
      ({ counts }) =>
        counts !== undefined &&
        counts.total > 0 &&
        counts.ocean / counts.total >= MARINE_WORLD_THRESHOLD
    )
    .map(({ world, counts }) => ({
      id: world.id,
      title: pickText(locale, world.name, world.name_en),
      cover: world.cover_image_url,
      legendCount: counts!.ocean,
    }))
    .sort((a, b) => b.legendCount - a.legendCount);
}

export function statusForAccount(
  title: string,
  species: OceanSpecies[]
): string | null {
  const haystack = title.toLocaleLowerCase();

  let best: OceanSpecies | null = null;
  for (const candidate of species) {
    if (!candidate.status) continue;
    const name = candidate.name.toLocaleLowerCase();
    if (name.length < 4) continue;
    if (!haystack.includes(name)) continue;
    if (!best || name.length > best.name.length) best = candidate;
  }

  return best?.status ?? null;
}

export type OceanLimits = {
  articles: number;
  events: number;
  extinct: number;
  endangered: number;
};

const LIMITS: OceanLimits = { articles: 6, events: 6, extinct: 4, endangered: 4 };

export async function getOceanWorld(
  locale: Locale,
  feed: { worlds: WorldRow[]; legendWorlds: LegendWorldLink[]; legends: LegendCardRow[] },
  limits: Partial<OceanLimits> = {}
): Promise<OceanWorld> {
  const take: OceanLimits = { ...LIMITS, ...limits };

  let degraded = false;
  const orEmpty = async <T>(label: string, read: () => Promise<T[]>): Promise<T[]> => {
    const result = await safe(`ocean ${label}`, read);
    if (result.error) degraded = true;
    return result.data ?? [];
  };

  const legendRows = oceanLegends(feed.legends);
  const [species, articles, events, extinct, endangered] = await Promise.all([
    orEmpty("species", () => readMarineSpecies(locale)),
    orEmpty("articles", () => readMarinePosts(locale, "article", take.articles)),
    orEmpty("events", () => readMarinePosts(locale, "event", take.events)),
    orEmpty("extinct", () => readMarinePosts(locale, "extinct", take.extinct)),
    orEmpty("endangered", () => readMarinePosts(locale, "endangered", take.endangered)),
  ]);

  const duels = await orEmpty("duels", () =>
    readMarineDuels(locale, new Set(species.map((row) => row.id)))
  );

  // A page missing a section because of an outage must not stay cached for the full window.
  if (degraded) await holdBriefly();

  return {
    legends: legendRows.map((row) => toCard(row, locale)),
    doorways: marineDoorways(feed.worlds, feed.legendWorlds, feed.legends, locale),
    species,
    duels,
    articles,
    events,
    extinct,
    endangered,
  };
}
