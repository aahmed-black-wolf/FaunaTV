import "server-only";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { blogCached, getSlugRedirect, type PostSummary } from "@/lib/db/articles";
import { contentDb } from "@/lib/supabase/content";
import type { ContentKind } from "@/lib/articles/sections";

function localePrefix(language: Locale): string {
  return language === "en" ? "/en" : "";
}

export function animalPath(language: Locale, slug: string): string {
  return `${localePrefix(language)}/animals/${slug}`;
}

export function animalsIndexPath(language: Locale): string {
  return `${localePrefix(language)}/animals`;
}

export function comparePath(language: Locale, slug: string): string {
  return `${localePrefix(language)}/compare/${slug}`;
}

export function compareIndexPath(language: Locale): string {
  return `${localePrefix(language)}/compare`;
}

export function faunaTvLegendPath(language: Locale, legendSlug: string): string {
  return `${localePrefix(language)}/legend/${legendSlug}`;
}

export async function entityGone(
  entity: "animal" | "comparison",
  language: Locale,
  slug: string
): Promise<never> {
  const target = await getSlugRedirect(entity, language, slug);
  if (target) {
    permanentRedirect(
      entity === "animal" ? animalPath(language, target) : comparePath(language, target)
    );
  }
  notFound();
}

export interface AnimalMedia {
  public_url: string;
  license: string | null;
  license_url: string | null;
  attribution: string | null;
  source_page: string | null;
  author: string | null;
  width: number | null;
  height: number | null;
}

export interface Measurement {
  min: number | null;
  max: number | null;
  note: string | null;
  unit: string;
}

export interface AnimalSummary {
  id: string;
  slug: string;
  animal_group: string | null;
  scientific_name: string | null;
  conservation_status: string | null;
  media: AnimalMedia | null;
  common_name: string;
  translated_slug: string;
  summary: string;
  image_alt: string | null;
}

export interface Animal extends AnimalSummary {
  taxon_class: string | null;
  taxon_order: string | null;
  taxon_family: string | null;
  taxon_genus: string | null;
  taxon_species: string | null;

  weight: Measurement;
  length: Measurement;
  height: Measurement;
  lifespan_wild_years: number | null;
  lifespan_max_years: number | null;
  lifespan_note: string | null;
  top_speed_kmh: number | null;
  speed_note: string | null;
  bite_force_psi: number | null;
  bite_force_note: string | null;
  is_venomous: boolean;
  venom_note: string | null;
  population_note: string | null;

  habitat: string | null;
  distribution: string | null;
  diet: string | null;
  hunting_behaviour: string | null;
  predators: string | null;
  threats: string | null;
  defences: string | null;
  senses: string | null;
  abilities: string | null;
  reproduction: string | null;
  social_behaviour: string | null;
  facts: string[];

  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  keywords: string[];

  sources: Array<{ title?: string; publisher?: string; url?: string; note?: string }>;
  faunatv_legend_slug: string | null;
  updated_at: string;
  published_at: string | null;
}

export interface ComparisonSummary {
  id: string;
  slug: string;
  title: string;
  translated_slug: string;
  summary: string;
  media: AnimalMedia | null;
  image_alt: string | null;
  animal_a: AnimalSummary | null;
  animal_b: AnimalSummary | null;
}

export interface Comparison extends ComparisonSummary {
  key_differences: string | null;
  similarities: string | null;
  body: string | null;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  keywords: string[];
  sources: Array<{ title?: string; publisher?: string; url?: string; note?: string }>;
  faunatv_legend_slug: string | null;
  updated_at: string;
  published_at: string | null;
}

const ANIMAL_FACTS = `
  id, slug, animal_group, scientific_name, conservation_status,
  taxon_class, taxon_order, taxon_family, taxon_genus, taxon_species,
  weight_min_kg, weight_max_kg, weight_note,
  length_min_cm, length_max_cm, length_note,
  height_min_cm, height_max_cm, height_note,
  lifespan_wild_years, lifespan_max_years, lifespan_note,
  top_speed_kmh, speed_note, bite_force_psi, bite_force_note,
  is_venomous, venom_note, population_note,
  sources, faunatv_legend_slug, published_at, updated_at,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height )
`;

const ANIMAL_SUMMARY_FACTS = `
  id, slug, animal_group, scientific_name, conservation_status,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height )
`;

const ANIMAL_TR = `
  common_name, slug, summary, image_alt,
  habitat, distribution, diet, hunting_behaviour, predators, threats,
  defences, senses, abilities, reproduction, social_behaviour, facts,
  seo_title, seo_description, canonical_url, keywords
`;

function one<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

type Row = Record<string, unknown>;

export interface SitemapEntityRow {
  id: string;
  slug: string;
  updated_at: string;
  image: { loc: string; title: string | null; caption: string | null } | null;
}

function sitemapImage(
  factRow: Row,
  title: string | null,
  caption: string | null
): SitemapEntityRow["image"] {
  const media = one(factRow.media as Row | Row[] | null);
  const loc = media?.public_url as string | undefined;
  return loc ? { loc, title, caption } : null;
}

function measurement(row: Row, prefix: string, unit: string): Measurement {
  return {
    min: (row[`${prefix}_min_${unit === "kg" ? "kg" : "cm"}`] as number | null) ?? null,
    max: (row[`${prefix}_max_${unit === "kg" ? "kg" : "cm"}`] as number | null) ?? null,
    note: (row[`${prefix}_note`] as string | null) ?? null,
    unit,
  };
}

function toAnimalSummary(row: Row, tr: Row): AnimalSummary {
  return {
    id: row.id as string,
    slug: row.slug as string,
    animal_group: (row.animal_group as string | null) ?? null,
    scientific_name: (row.scientific_name as string | null) ?? null,
    conservation_status: (row.conservation_status as string | null) ?? null,
    media: one(row.media as AnimalMedia | AnimalMedia[] | null),
    common_name: tr.common_name as string,
    translated_slug: tr.slug as string,
    summary: tr.summary as string,
    image_alt: (tr.image_alt as string | null) ?? null,
  };
}

export interface AnimalList {
  animals: AnimalSummary[];
  page: number;
  total: number;
  totalPages: number;
}

export const ANIMALS_PAGE_SIZE = 24;

export const getAnimals = blogCached("getAnimals", async function getAnimals(
  language: Locale,
  { page = 1, group, pageSize = ANIMALS_PAGE_SIZE }: { page?: number; group?: string; pageSize?: number } = {}
): Promise<AnimalList> {
  const from = (page - 1) * pageSize;

  let query = contentDb
    .from("blog_animal_translations")
    .select(`${ANIMAL_TR}, animal:animal_id!inner ( ${ANIMAL_SUMMARY_FACTS}, status )`, { count: "exact" })
    .eq("language", language)
    .eq("animal.status", "published");

  if (group) query = query.eq("animal.animal_group", group);

  const { data, count, error } = await query
    .order("common_name", { ascending: true })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`animals: ${error.message}`);

  const animals = (data ?? [])
    .map((r) => {
      const animal = one((r as Row).animal as Row | Row[] | null);
      return animal ? toAnimalSummary(animal, r as Row) : null;
    })
    .filter(Boolean) as AnimalSummary[];

  return {
    animals,
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
});

export const getAnimalGroups = blogCached("getAnimalGroups", async function getAnimalGroups(): Promise<Array<{ group: string; count: number }>> {
  const { data, error } = await contentDb
    .from("blog_animals")
    .select("animal_group")
    .eq("status", "published")
    .not("animal_group", "is", null);

  if (error) throw new Error(`animal groups: ${error.message}`);

  const counts = new Map<string, number>();
  for (const row of data ?? []) {
    const g = (row as Row).animal_group as string;
    counts.set(g, (counts.get(g) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([group, count]) => ({ group, count }))
    .sort((a, b) => b.count - a.count);
});

export const getAllPublishedAnimalSlugs = blogCached("getAllPublishedAnimalSlugs", async function getAllPublishedAnimalSlugs(
  language: Locale
): Promise<SitemapEntityRow[]> {
  const { data, error } = await contentDb
    .from("blog_animal_translations")
    .select(
      "slug, common_name, image_alt, summary, habitat, distribution, diet, hunting_behaviour, predators, threats, defences, senses, abilities, reproduction, social_behaviour, facts, animal:animal_id!inner ( id, updated_at, status, media:featured_image_id ( public_url ) )"
    )
    .eq("language", language)
    .eq("animal.status", "published");

  if (error) throw new Error(`animal sitemap: ${error.message}`);

  return (data ?? [])
    .map((r) => {
      const row = r as Row;
      const a = one(row.animal as Row | Row[] | null);
      if (!a) return null;
      return {
        id: a.id as string,
        slug: row.slug as string,
        updated_at: a.updated_at as string,
        image: sitemapImage(a, row.common_name as string | null, row.image_alt as string | null),
      };
    })
    .filter(Boolean) as SitemapEntityRow[];
});

export const getAnimal = cache(blogCached("getAnimal", async function getAnimal(language: Locale, slug: string): Promise<Animal | null> {
  const { data, error } = await contentDb
    .from("blog_animal_translations")
    .select(`${ANIMAL_TR}, animal:animal_id!inner ( ${ANIMAL_FACTS}, status )`)
    .eq("language", language)
    .eq("slug", slug)
    .eq("animal.status", "published")
    .maybeSingle();

  if (error) throw new Error(`animal: ${error.message}`);
  if (!data) return null;

  const tr = data as Row;
  const row = one(tr.animal as Row | Row[] | null);
  if (!row) return null;

  return {
    ...toAnimalSummary(row, tr),
    taxon_class: (row.taxon_class as string | null) ?? null,
    taxon_order: (row.taxon_order as string | null) ?? null,
    taxon_family: (row.taxon_family as string | null) ?? null,
    taxon_genus: (row.taxon_genus as string | null) ?? null,
    taxon_species: (row.taxon_species as string | null) ?? null,

    weight: measurement(row, "weight", "kg"),
    length: measurement(row, "length", "cm"),
    height: measurement(row, "height", "cm"),
    lifespan_wild_years: (row.lifespan_wild_years as number | null) ?? null,
    lifespan_max_years: (row.lifespan_max_years as number | null) ?? null,
    lifespan_note: (row.lifespan_note as string | null) ?? null,
    top_speed_kmh: (row.top_speed_kmh as number | null) ?? null,
    speed_note: (row.speed_note as string | null) ?? null,
    bite_force_psi: (row.bite_force_psi as number | null) ?? null,
    bite_force_note: (row.bite_force_note as string | null) ?? null,
    is_venomous: Boolean(row.is_venomous),
    venom_note: (row.venom_note as string | null) ?? null,
    population_note: (row.population_note as string | null) ?? null,

    habitat: (tr.habitat as string | null) ?? null,
    distribution: (tr.distribution as string | null) ?? null,
    diet: (tr.diet as string | null) ?? null,
    hunting_behaviour: (tr.hunting_behaviour as string | null) ?? null,
    predators: (tr.predators as string | null) ?? null,
    threats: (tr.threats as string | null) ?? null,
    defences: (tr.defences as string | null) ?? null,
    senses: (tr.senses as string | null) ?? null,
    abilities: (tr.abilities as string | null) ?? null,
    reproduction: (tr.reproduction as string | null) ?? null,
    social_behaviour: (tr.social_behaviour as string | null) ?? null,
    facts: (tr.facts as string[] | null) ?? [],

    seo_title: (tr.seo_title as string | null) ?? null,
    seo_description: (tr.seo_description as string | null) ?? null,
    canonical_url: (tr.canonical_url as string | null) ?? null,
    keywords: (tr.keywords as string[] | null) ?? [],

    sources: (row.sources as Animal["sources"]) ?? [],
    faunatv_legend_slug: (row.faunatv_legend_slug as string | null) ?? null,
    updated_at: row.updated_at as string,
    published_at: (row.published_at as string | null) ?? null,
  };
}));

export async function getAnimalTranslation(
  animalId: string,
  language: Locale
): Promise<{ slug: string } | null> {
  const { data } = await contentDb
    .from("blog_animal_translations")
    .select("slug")
    .eq("animal_id", animalId)
    .eq("language", language)
    .maybeSingle();
  return (data as { slug: string } | null) ?? null;
}

const COMPARISON_TR = `
  title, slug, summary, key_differences, similarities, body,
  seo_title, seo_description, canonical_url, keywords, image_alt
`;

const COMPARISON_FACTS = `
  id, slug, sources, faunatv_legend_slug, published_at, updated_at,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height ),
  animal_a:animal_a_id ( ${ANIMAL_SUMMARY_FACTS} ),
  animal_b:animal_b_id ( ${ANIMAL_SUMMARY_FACTS} )
`;

async function attachAnimalNames(
  language: Locale,
  rows: Array<{ animal_a: Row | null; animal_b: Row | null }>
): Promise<Map<string, Row>> {
  const ids = new Set<string>();
  for (const r of rows) {
    if (r.animal_a?.id) ids.add(r.animal_a.id as string);
    if (r.animal_b?.id) ids.add(r.animal_b.id as string);
  }
  if (!ids.size) return new Map();

  const { data } = await contentDb
    .from("blog_animal_translations")
    .select("animal_id, common_name, slug, summary, image_alt")
    .eq("language", language)
    .in("animal_id", [...ids]);

  return new Map((data ?? []).map((t) => [(t as Row).animal_id as string, t as Row]));
}

function buildComparisonAnimal(row: Row | null, names: Map<string, Row>): AnimalSummary | null {
  if (!row) return null;
  const tr = names.get(row.id as string);
  if (!tr) return null;
  return toAnimalSummary(row, tr);
}

export interface ComparisonList {
  comparisons: ComparisonSummary[];
  page: number;
  total: number;
  totalPages: number;
}

export const COMPARISONS_PAGE_SIZE = 24;

export const getComparisons = blogCached("getComparisons", async function getComparisons(
  language: Locale,
  { page = 1, pageSize = COMPARISONS_PAGE_SIZE }: { page?: number; pageSize?: number } = {}
): Promise<ComparisonList> {
  const from = (page - 1) * pageSize;

  const { data, count, error } = await contentDb
    .from("blog_comparison_translations")
    .select(`${COMPARISON_TR}, comparison:comparison_id!inner ( ${COMPARISON_FACTS}, status )`, {
      count: "exact",
    })
    .eq("language", language)
    .eq("comparison.status", "published")
    .order("title", { ascending: true })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`comparisons: ${error.message}`);

  const rows = (data ?? []).map((r) => ({
    tr: r as Row,
    cmp: one((r as Row).comparison as Row | Row[] | null),
  }));

  const names = await attachAnimalNames(
    language,
    rows.map(({ cmp }) => ({
      animal_a: one(cmp?.animal_a as Row | Row[] | null),
      animal_b: one(cmp?.animal_b as Row | Row[] | null),
    }))
  );

  const comparisons = rows
    .filter(({ cmp }) => cmp)
    .map(({ tr, cmp }) => ({
      id: cmp!.id as string,
      slug: cmp!.slug as string,
      title: tr.title as string,
      translated_slug: tr.slug as string,
      summary: tr.summary as string,
      media: one(cmp!.media as AnimalMedia | AnimalMedia[] | null),
      image_alt: (tr.image_alt as string | null) ?? null,
      animal_a: buildComparisonAnimal(one(cmp!.animal_a as Row | Row[] | null), names),
      animal_b: buildComparisonAnimal(one(cmp!.animal_b as Row | Row[] | null), names),
    }));

  return {
    comparisons,
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
});

export const getAllPublishedComparisonSlugs = blogCached("getAllPublishedComparisonSlugs", async function getAllPublishedComparisonSlugs(
  language: Locale
): Promise<SitemapEntityRow[]> {
  const { data, error } = await contentDb
    .from("blog_comparison_translations")
    .select(
      "slug, title, image_alt, summary, key_differences, similarities, body, comparison:comparison_id!inner ( id, updated_at, status, media:featured_image_id ( public_url ) )"
    )
    .eq("language", language)
    .eq("comparison.status", "published");

  if (error) throw new Error(`comparison sitemap: ${error.message}`);

  return (data ?? [])
    .map((r) => {
      const row = r as Row;
      const c = one(row.comparison as Row | Row[] | null);
      if (!c) return null;
      return {
        id: c.id as string,
        slug: row.slug as string,
        updated_at: c.updated_at as string,
        image: sitemapImage(c, row.title as string | null, row.image_alt as string | null),
      };
    })
    .filter(Boolean) as SitemapEntityRow[];
});

export const getComparison = cache(blogCached("getComparison", async function getComparison(language: Locale, slug: string): Promise<Comparison | null> {
  const { data, error } = await contentDb
    .from("blog_comparison_translations")
    .select(`${COMPARISON_TR}, comparison:comparison_id!inner ( ${COMPARISON_FACTS}, status )`)
    .eq("language", language)
    .eq("slug", slug)
    .eq("comparison.status", "published")
    .maybeSingle();

  if (error) throw new Error(`comparison: ${error.message}`);
  if (!data) return null;

  const tr = data as Row;
  const cmp = one(tr.comparison as Row | Row[] | null);
  if (!cmp) return null;

  const a = one(cmp.animal_a as Row | Row[] | null);
  const b = one(cmp.animal_b as Row | Row[] | null);
  const names = await attachAnimalNames(language, [{ animal_a: a, animal_b: b }]);

  return {
    id: cmp.id as string,
    slug: cmp.slug as string,
    title: tr.title as string,
    translated_slug: tr.slug as string,
    summary: tr.summary as string,
    media: one(cmp.media as AnimalMedia | AnimalMedia[] | null),
    image_alt: (tr.image_alt as string | null) ?? null,
    animal_a: buildComparisonAnimal(a, names),
    animal_b: buildComparisonAnimal(b, names),
    key_differences: (tr.key_differences as string | null) ?? null,
    similarities: (tr.similarities as string | null) ?? null,
    body: (tr.body as string | null) ?? null,
    seo_title: (tr.seo_title as string | null) ?? null,
    seo_description: (tr.seo_description as string | null) ?? null,
    canonical_url: (tr.canonical_url as string | null) ?? null,
    keywords: (tr.keywords as string[] | null) ?? [],
    sources: (cmp.sources as Comparison["sources"]) ?? [],
    faunatv_legend_slug: (cmp.faunatv_legend_slug as string | null) ?? null,
    updated_at: cmp.updated_at as string,
    published_at: (cmp.published_at as string | null) ?? null,
  };
}));

export async function getComparisonTranslation(
  comparisonId: string,
  language: Locale
): Promise<{ slug: string } | null> {
  const { data } = await contentDb
    .from("blog_comparison_translations")
    .select("slug")
    .eq("comparison_id", comparisonId)
    .eq("language", language)
    .maybeSingle();
  return (data as { slug: string } | null) ?? null;
}

export interface RelatedContent {
  articles: PostSummary[];
  events: PostSummary[];
  legends: PostSummary[];
  animals: AnimalSummary[];
  comparisons: ComparisonSummary[];
}

const EMPTY_RELATED: RelatedContent = {
  articles: [],
  events: [],
  legends: [],
  animals: [],
  comparisons: [],
};

type EntityType = "article" | "animal" | "comparison";

const RELATED_SUMMARY_COLUMNS = `
  id, translation_group_id, language, title, slug, excerpt,
  reading_minutes, published_at, featured_image_alt, content_kind,
  event_start_date, event_end_date, event_location,
  faunatv_legend_slug, faunatv_is_premium,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height ),
  category:category_id ( slug, name_en, name_ar )
`;

async function neighbourIds(
  type: EntityType,
  id: string
): Promise<Map<EntityType, string[]>> {
  const [outgoing, incoming] = await Promise.all([
    contentDb
      .from("blog_entity_links")
      .select("target_type, target_id, weight")
      .eq("source_type", type)
      .eq("source_id", id)
      .order("weight", { ascending: false }),
    contentDb
      .from("blog_entity_links")
      .select("source_type, source_id, weight")
      .eq("target_type", type)
      .eq("target_id", id)
      .order("weight", { ascending: false }),
  ]);

  const byType = new Map<EntityType, string[]>();
  const push = (t: EntityType, v: string) => {
    const list = byType.get(t) ?? [];
    if (!list.includes(v)) list.push(v);
    byType.set(t, list);
  };

  for (const row of outgoing.data ?? []) {
    push((row as Row).target_type as EntityType, (row as Row).target_id as string);
  }
  for (const row of incoming.data ?? []) {
    push((row as Row).source_type as EntityType, (row as Row).source_id as string);
  }
  return byType;
}

async function articlesInLanguage(
  ids: string[],
  language: Locale,
  limitPerKind: number
): Promise<{ articles: PostSummary[]; events: PostSummary[]; legends: PostSummary[] }> {
  if (!ids.length) return { articles: [], events: [], legends: [] };

  const { data: groups } = await contentDb
    .from("blog_articles")
    .select("translation_group_id")
    .in("id", ids);

  const groupIds = [...new Set((groups ?? []).map((g) => (g as Row).translation_group_id as string))];
  if (!groupIds.length) return { articles: [], events: [], legends: [] };

  const { data } = await contentDb
    .from("blog_articles")
    .select(RELATED_SUMMARY_COLUMNS)
    .in("translation_group_id", groupIds)
    .eq("language", language)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  const rows = (data ?? []) as unknown as PostSummary[];
  const pick = (kind: ContentKind) => rows.filter((r) => r.content_kind === kind).slice(0, limitPerKind);

  return { articles: pick("article"), events: pick("event"), legends: pick("legend") };
}

async function animalsByIds(ids: string[], language: Locale, limit: number): Promise<AnimalSummary[]> {
  if (!ids.length) return [];
  const { data } = await contentDb
    .from("blog_animal_translations")
    .select(`${ANIMAL_TR}, animal:animal_id!inner ( ${ANIMAL_SUMMARY_FACTS}, status )`)
    .eq("language", language)
    .in("animal_id", ids)
    .eq("animal.status", "published")
    .limit(limit);

  return (data ?? [])
    .map((r) => {
      const animal = one((r as Row).animal as Row | Row[] | null);
      return animal ? toAnimalSummary(animal, r as Row) : null;
    })
    .filter(Boolean) as AnimalSummary[];
}

async function comparisonsByIds(
  ids: string[],
  language: Locale,
  limit: number
): Promise<ComparisonSummary[]> {
  if (!ids.length) return [];
  const { data } = await contentDb
    .from("blog_comparison_translations")
    .select(`${COMPARISON_TR}, comparison:comparison_id!inner ( ${COMPARISON_FACTS}, status )`)
    .eq("language", language)
    .in("comparison_id", ids)
    .eq("comparison.status", "published")
    .limit(limit);

  const rows = (data ?? []).map((r) => ({
    tr: r as Row,
    cmp: one((r as Row).comparison as Row | Row[] | null),
  }));

  const names = await attachAnimalNames(
    language,
    rows.map(({ cmp }) => ({
      animal_a: one(cmp?.animal_a as Row | Row[] | null),
      animal_b: one(cmp?.animal_b as Row | Row[] | null),
    }))
  );

  return rows
    .filter(({ cmp }) => cmp)
    .map(({ tr, cmp }) => ({
      id: cmp!.id as string,
      slug: cmp!.slug as string,
      title: tr.title as string,
      translated_slug: tr.slug as string,
      summary: tr.summary as string,
      media: one(cmp!.media as AnimalMedia | AnimalMedia[] | null),
      image_alt: (tr.image_alt as string | null) ?? null,
      animal_a: buildComparisonAnimal(one(cmp!.animal_a as Row | Row[] | null), names),
      animal_b: buildComparisonAnimal(one(cmp!.animal_b as Row | Row[] | null), names),
    }));
}

export async function getRelatedEntities(
  type: EntityType,
  id: string,
  language: Locale,
  limitPerKind = 6
): Promise<RelatedContent> {
  let byType: Map<EntityType, string[]>;
  try {
    byType = await neighbourIds(type, id);
  } catch {
    return EMPTY_RELATED;
  }

  const [articleSets, animals, comparisons] = await Promise.all([
    articlesInLanguage(byType.get("article") ?? [], language, limitPerKind),
    animalsByIds(byType.get("animal") ?? [], language, limitPerKind),
    comparisonsByIds(byType.get("comparison") ?? [], language, limitPerKind),
  ]);

  return { ...articleSets, animals, comparisons };
}
