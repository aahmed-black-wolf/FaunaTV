import {
  buildSitemap,
  groupByTranslation,
  pairedEntries,
  sharedPathEntries,
  sitemapResponse,
  type SitemapEntry,
} from "@/lib/seo/sitemap-xml";
import type { Locale } from "@/i18n/routing";
import { postPath, sectionPath, type ContentKind } from "@/lib/articles/sections";
import { getAllPublished } from "@/lib/db/articles";
import type { SitemapEntityRow } from "@/lib/db/knowledge";
import { safe } from "@/lib/cache/safe";
import { holdBriefly } from "@/lib/cache/hold-briefly";

function articleRest(row: {
  updated_at: string;
  image: { loc: string; title: string | null; caption: string | null } | null;
}): Omit<SitemapEntry, "path" | "alternates"> {
  return {
    lastModified: row.updated_at,
    changeFrequency: "weekly",
    priority: 0.8,
    images: row.image ? [row.image] : undefined,
  };
}

async function readOrEmpty<T>(label: string, read: () => Promise<T[]>): Promise<T[]> {
  const result = await safe(label, read);
  if (!result.error) return result.data;
  await holdBriefly();
  return [];
}

export async function articleSectionSitemap(
  kind: ContentKind,
  extraEntries: SitemapEntry[] = []
): Promise<Response> {
  const [arabic, english] = await Promise.all([
    readOrEmpty(`${kind} sitemap ar`, () => getAllPublished("ar", kind)),
    readOrEmpty(`${kind} sitemap en`, () => getAllPublished("en", kind)),
  ]);

  const entries: SitemapEntry[] = [
    ...sharedPathEntries(sectionPath("ar", kind), {
      changeFrequency: kind === "article" ? "daily" : "weekly",
      priority: 0.9,
    }),
  ];

  for (const { ar, en } of groupByTranslation(arabic, english, (row) => row.translation_group_id)) {
    entries.push(
      ...pairedEntries(
        ar ? { path: postPath("ar", kind, ar.slug), rest: articleRest(ar) } : null,
        en ? { path: postPath("en", kind, en.slug), rest: articleRest(en) } : null
      )
    );
  }

  entries.push(...extraEntries);

  return sitemapResponse(buildSitemap(entries));
}

export async function entitySectionSitemap(options: {
  indexPath: (language: Locale) => string;
  entityPath: (language: Locale, slug: string) => string;
  read: (language: Locale) => Promise<SitemapEntityRow[]>;
}): Promise<Response> {
  const [arabic, english] = await Promise.all([
    readOrEmpty("entity sitemap ar", () => options.read("ar")),
    readOrEmpty("entity sitemap en", () => options.read("en")),
  ]);

  const entries: SitemapEntry[] = [
    ...sharedPathEntries(options.indexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
  ];

  for (const { ar, en } of groupByTranslation(arabic, english, (row) => row.id)) {
    entries.push(
      ...pairedEntries(
        ar ? { path: options.entityPath("ar", ar.slug), rest: articleRest(ar) } : null,
        en ? { path: options.entityPath("en", en.slug), rest: articleRest(en) } : null
      )
    );
  }

  return sitemapResponse(buildSitemap(entries));
}
