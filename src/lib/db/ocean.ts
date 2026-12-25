import "server-only";
import type { Locale } from "@/i18n/routing";
import type { ContentKind } from "@/lib/articles/sections";
import type { PostSummary } from "@/lib/db/articles";
import { isMarineAnimal, MARINE_CATEGORY_SLUG } from "@/lib/ocean/marine";
import { contentDb } from "@/lib/supabase/content";

export type OceanClade =
  | "cetaceans"
  | "sharks"
  | "mammals"
  | "seabirds"
  | "reptiles"
  | "fish"
  | "invertebrates";

export type OceanSpecies = {
  id: string;
  slug: string;
  name: string;
  scientificName: string | null;
  summary: string;
  image: string | null;
  imageAlt: string | null;
  status: string | null;
  clade: OceanClade;
};

export type OceanDuel = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  left: { name: string; image: string | null } | null;
  right: { name: string; image: string | null } | null;
};

type FactRow = {
  id: string;
  slug: string;
  animal_group: string | null;
  taxon_class: string | null;
  taxon_order: string | null;
  scientific_name: string | null;
  conservation_status: string | null;
  media: { public_url: string } | { public_url: string }[] | null;
};

type TranslationRow = {
  animal_id: string;
  common_name: string;
  slug: string;
  summary: string;
  image_alt: string | null;
};

function firstOf<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function cladeOf(row: FactRow): OceanClade {
  if (row.taxon_order === "Cetacea") return "cetaceans";
  if (row.taxon_class === "Chondrichthyes") return "sharks";
  if (row.taxon_class === "Aves") return "seabirds";
  if (row.taxon_class === "Reptilia") return "reptiles";
  if (row.taxon_class === "Mammalia") return "mammals";
  if (row.taxon_class === "Actinopterygii") return "fish";
  return "invertebrates";
}

export async function readMarineSpecies(language: Locale): Promise<OceanSpecies[]> {
  const { data: facts, error } = await contentDb
    .from("blog_animals")
    .select(
      "id, slug, animal_group, taxon_class, taxon_order, scientific_name, conservation_status, media:featured_image_id ( public_url )"
    )
    .eq("status", "published");

  if (error) throw error;

  const marine = (facts as unknown as FactRow[]).filter(isMarineAnimal);
  if (marine.length === 0) return [];

  const { data: translations, error: trError } = await contentDb
    .from("blog_animal_translations")
    .select("animal_id, common_name, slug, summary, image_alt")
    .eq("language", language)
    .in(
      "animal_id",
      marine.map((row) => row.id)
    );

  if (trError) throw trError;

  const byAnimal = new Map(
    (translations as TranslationRow[]).map((row) => [row.animal_id, row])
  );

  return marine
    .map((row): OceanSpecies | null => {
      const tr = byAnimal.get(row.id);
      if (!tr) return null;

      return {
        id: row.id,
        slug: tr.slug,
        name: tr.common_name,
        scientificName: row.scientific_name,
        summary: tr.summary,
        image: firstOf(row.media)?.public_url ?? null,
        imageAlt: tr.image_alt,
        status: row.conservation_status,
        clade: cladeOf(row),
      };
    })
    .filter((row): row is OceanSpecies => row !== null)
    .sort((a, b) => a.name.localeCompare(b.name, language));
}

type DuelSide = { id: string; media: { public_url: string } | { public_url: string }[] | null };

type DuelRow = {
  slug: string;
  title: string;
  summary: string;
  comparison:
    | {
        id: string;
        animal_a_id: string;
        animal_b_id: string;
        animal_a: DuelSide | DuelSide[] | null;
        animal_b: DuelSide | DuelSide[] | null;
      }
    | Array<{
        id: string;
        animal_a_id: string;
        animal_b_id: string;
        animal_a: DuelSide | DuelSide[] | null;
        animal_b: DuelSide | DuelSide[] | null;
      }>
    | null;
};

export async function readMarineDuels(
  language: Locale,
  marineIds: ReadonlySet<string>
): Promise<OceanDuel[]> {
  if (marineIds.size === 0) return [];

  const { data, error } = await contentDb
    .from("blog_comparison_translations")
    .select(
      `slug, title, summary,
       comparison:comparison_id!inner (
         id, status, animal_a_id, animal_b_id,
         animal_a:animal_a_id ( id, media:featured_image_id ( public_url ) ),
         animal_b:animal_b_id ( id, media:featured_image_id ( public_url ) )
       )`
    )
    .eq("language", language)
    .eq("comparison.status", "published")
    .order("title", { ascending: true });

  if (error) throw error;

  const rows = (data as unknown as DuelRow[])
    .map((row) => ({ tr: row, comparison: firstOf(row.comparison) }))
    .filter(
      (row) =>
        row.comparison !== null &&
        (marineIds.has(row.comparison.animal_a_id) ||
          marineIds.has(row.comparison.animal_b_id))
    );

  if (rows.length === 0) return [];

  const animalIds = new Set<string>();
  for (const { comparison } of rows) {
    animalIds.add(comparison!.animal_a_id);
    animalIds.add(comparison!.animal_b_id);
  }

  const { data: names, error: namesError } = await contentDb
    .from("blog_animal_translations")
    .select("animal_id, common_name")
    .eq("language", language)
    .in("animal_id", [...animalIds]);

  if (namesError) throw namesError;

  const nameById = new Map(
    ((names ?? []) as Array<{ animal_id: string; common_name: string }>).map((row) => [
      row.animal_id,
      row.common_name,
    ])
  );

  const side = (id: string, embed: DuelSide | DuelSide[] | null) => {
    const name = nameById.get(id);
    if (!name) return null;
    return { name, image: firstOf(firstOf(embed)?.media ?? null)?.public_url ?? null };
  };

  return rows.map(({ tr, comparison }) => ({
    id: comparison!.id,
    slug: tr.slug,
    title: tr.title,
    summary: tr.summary,
    left: side(comparison!.animal_a_id, comparison!.animal_a),
    right: side(comparison!.animal_b_id, comparison!.animal_b),
  }));
}

const POST_COLUMNS = `
  id, translation_group_id, language, title, slug, excerpt,
  reading_minutes, published_at, featured_image_alt,
  media:featured_image_id ( public_url, license, attribution, source_page, width, height ),
  category:category_id!inner ( slug, name_en, name_ar ),
  content_kind, event_start_date, event_end_date, event_location,
  faunatv_legend_slug, faunatv_is_premium
`;

export async function readMarinePosts(
  language: Locale,
  kind: ContentKind,
  limit: number
): Promise<PostSummary[]> {
  const { data, error } = await contentDb
    .from("blog_articles")
    .select(POST_COLUMNS)
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", kind)
    .eq("category.slug", MARINE_CATEGORY_SLUG)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data as unknown as PostSummary[];
}
