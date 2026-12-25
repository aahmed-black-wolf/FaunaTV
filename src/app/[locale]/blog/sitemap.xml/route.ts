import { tagPath } from "@/lib/articles/sections";
import { getPublishedTagSlugs } from "@/lib/db/articles";
import { articleSectionSitemap } from "@/lib/articles/section-sitemap";
import { pairedEntries, type SitemapEntry } from "@/lib/seo/sitemap-xml";
import { safeOr } from "@/lib/cache/safe";

export const revalidate = 3600;

async function tagEntries(): Promise<SitemapEntry[]> {
  const [arabic, english] = await Promise.all([
    safeOr("tag sitemap ar", () => getPublishedTagSlugs("ar"), [] as string[]),
    safeOr("tag sitemap en", () => getPublishedTagSlugs("en"), [] as string[]),
  ]);
  const arSet = new Set(arabic);
  const enSet = new Set(english);

  return [...new Set([...arabic, ...english])].sort().flatMap((slug) =>
    pairedEntries(
      arSet.has(slug) ? { path: tagPath("ar", slug) } : null,
      enSet.has(slug) ? { path: tagPath("en", slug) } : null,
      { changeFrequency: "weekly", priority: 0.6 }
    )
  );
}

export async function GET(): Promise<Response> {
  return articleSectionSitemap("article", await tagEntries());
}
