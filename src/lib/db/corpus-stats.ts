import "server-only";
import type { Locale } from "@/i18n/routing";
import { ARTICLE_SECTIONS, type ContentKind } from "@/lib/articles/sections";
import { contentDb } from "@/lib/supabase/content";

async function countArticles(language: Locale, kind: ContentKind): Promise<number> {
  const { count } = await contentDb
    .from("blog_articles")
    .select("*", { count: "exact", head: true })
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", kind);
  return count ?? 0;
}

async function countEntities(
  table: "blog_animal_translations" | "blog_comparison_translations",
  parent: "animal" | "comparison",
  language: Locale
): Promise<number> {
  const { count } = await contentDb
    .from(table)
    .select(`*, ${parent}:${parent}_id!inner ( status )`, { count: "exact", head: true })
    .eq("language", language)
    .eq(`${parent}.status`, "published");
  return count ?? 0;
}

export async function countPublished(language: Locale): Promise<Record<string, number>> {
  try {
    const kinds = Object.keys(ARTICLE_SECTIONS) as ContentKind[];
    const [articleCounts, animals, comparisons] = await Promise.all([
      Promise.all(kinds.map((kind) => countArticles(language, kind))),
      countEntities("blog_animal_translations", "animal", language),
      countEntities("blog_comparison_translations", "comparison", language),
    ]);

    const counts: Record<string, number> = {
      "/animals": animals,
      "/compare": comparisons,
    };
    kinds.forEach((kind, index) => {
      counts[ARTICLE_SECTIONS[kind].path] = articleCounts[index];
    });
    return counts;
  } catch (error) {
    console.error("[llms.txt] could not count the published corpus", error);
    return {};
  }
}
