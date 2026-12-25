import "server-only";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { unstable_cache } from "next/cache";
import type { Locale } from "@/i18n/routing";
import { translatorFor } from "@/i18n/translator";
import { ARTICLE_SECTIONS, postPath, type ContentKind } from "@/lib/articles/sections";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";
import { contentDb } from "@/lib/supabase/content";
import { ORGANIZATION_ID, contentRights, imageRights, websiteId } from "@/lib/seo/entity";
import { breadcrumbList } from "@/lib/seo/structured-data";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function blogCached<F extends (...args: any[]) => Promise<unknown>>(name: string, read: F): F {
  return unstable_cache(read, ["blog", name], {
    revalidate: 300,
    tags: [CACHE_TAGS.content],
  }) as unknown as F;
}

export const PAGE_SIZE = 12;

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface BlogMedia {
  public_url: string;
  license: string | null;
  license_url: string | null;
  attribution: string | null;
  source_page: string | null;
  author: string | null;
  width: number | null;
  height: number | null;
}

export interface PostSummary {
  id: string;
  translation_group_id: string;
  language: Locale;
  title: string;
  slug: string;
  excerpt: string;
  reading_minutes: number | null;
  published_at: string | null;
  featured_image_alt: string | null;
  media: BlogMedia | null;
  category: { slug: string; name_en: string; name_ar: string } | null;
  content_kind: ContentKind;
  event_start_date: string | null;
  event_end_date: string | null;
  event_location: string | null;
  faunatv_legend_slug: string | null;
  faunatv_is_premium: boolean;
}

export interface Post extends PostSummary {
  content: string;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  keywords: string[];
  key_takeaways: string[];
  faq: FaqEntry[];
  word_count: number | null;
  updated_at: string;
  sources: Array<{ title?: string; publisher?: string; url?: string; note?: string }>;
  tags: Array<{ slug: string; name_en: string; name_ar: string }>;
  event_timeline: Array<{ date?: string; period?: string; label?: string; detail?: string }>;
}

const SUMMARY_COLUMNS = `
  id, translation_group_id, language, title, slug, excerpt,
  reading_minutes, published_at, featured_image_alt,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height ),
  category:category_id ( slug, name_en, name_ar ),
  content_kind, event_start_date, event_end_date, event_location,
  faunatv_legend_slug, faunatv_is_premium
`;

const FULL_COLUMNS = `
  ${SUMMARY_COLUMNS},
  content, seo_title, seo_description, canonical_url, og_title, og_description,
  keywords, key_takeaways, faq, word_count, updated_at, sources, event_timeline
`;

export interface PostList {
  posts: PostSummary[];
  page: number;
  totalPages: number;
  total: number;
}

export const getPosts = blogCached("getPosts", async function getPosts(
  language: Locale,
  page = 1,
  pageSize = PAGE_SIZE,
  kind: ContentKind = "article"
): Promise<PostList> {
  const from = (page - 1) * pageSize;

  const { data, count, error } = await contentDb
    .from("blog_articles")
    .select(SUMMARY_COLUMNS, { count: "exact" })
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", kind)
    .order("published_at", { ascending: false })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`blog: ${error.message}`);

  return {
    posts: (data ?? []) as unknown as PostSummary[],
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
});

export interface TagRef {
  slug: string;
  name_en: string;
  name_ar: string;
}

export const getTag = blogCached("getTag", async function getTag(slug: string): Promise<TagRef | null> {
  const { data, error } = await contentDb
    .from("blog_tags")
    .select("slug, name_en, name_ar")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`blog tag: ${error.message}`);
  return (data as TagRef | null) ?? null;
});

export function tagName(tag: TagRef | null, language: Locale, slug: string): string {
  if (!tag) return slug;
  const preferred = language === "ar" ? tag.name_ar : tag.name_en;
  return preferred?.trim() || tag.name_en?.trim() || tag.name_ar?.trim() || slug;
}

export const getPostsByTag = cache(blogCached("getPostsByTag", async function getPostsByTag(
  language: Locale,
  tagSlug: string,
  page = 1,
  pageSize = PAGE_SIZE
): Promise<PostList> {
  const { data: tag, error: tagError } = await contentDb
    .from("blog_tags")
    .select("id")
    .eq("slug", tagSlug)
    .maybeSingle();

  if (tagError) throw new Error(`blog tag: ${tagError.message}`);
  if (!tag) return { posts: [], page, total: 0, totalPages: 1 };

  const { data: joins, error: joinError } = await contentDb
    .from("blog_article_tags")
    .select("article_id")
    .eq("tag_id", tag.id);

  if (joinError) throw new Error(`blog tag: ${joinError.message}`);

  const ids = (joins ?? []).map((j) => j.article_id);
  if (!ids.length) return { posts: [], page, total: 0, totalPages: 1 };

  const from = (page - 1) * pageSize;
  const { data, count, error } = await contentDb
    .from("blog_articles")
    .select(SUMMARY_COLUMNS, { count: "exact" })
    .in("id", ids)
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", "article")
    .order("published_at", { ascending: false })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`blog: ${error.message}`);

  return {
    posts: (data ?? []) as unknown as PostSummary[],
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
}));

export type SlugEntity = ContentKind | "animal" | "comparison";

export async function getSlugRedirect(
  entity: SlugEntity,
  language: Locale,
  slug: string
): Promise<string | null> {
  const { data, error } = await contentDb
    .from("blog_slug_redirects")
    .select("new_slug")
    .eq("entity_type", entity)
    .eq("language", language)
    .eq("old_slug", slug)
    .maybeSingle();

  if (error) {
    console.error(`blog: slug redirect lookup failed — ${error.message}`);
    return null;
  }

  return (data as { new_slug: string } | null)?.new_slug ?? null;
}

export async function postGone(
  language: Locale,
  kind: ContentKind,
  slug: string
): Promise<never> {
  const target = await getSlugRedirect(kind, language, slug);
  if (target) permanentRedirect(postPath(language, kind, target));
  notFound();
}

export const getPost = cache(blogCached("getPost", async function getPost(
  language: Locale,
  slug: string,
  kind: ContentKind = "article"
): Promise<Post | null> {
  const { data, error } = await contentDb
    .from("blog_articles")
    .select(FULL_COLUMNS)
    .eq("language", language)
    .eq("slug", slug)
    .eq("status", "published")
    .eq("content_kind", kind)
    .maybeSingle();

  if (error) throw new Error(`blog: ${error.message}`);
  if (!data) return null;

  const post = data as unknown as Post;

  const { data: tagRows } = await contentDb
    .from("blog_article_tags")
    .select("tag:tag_id ( slug, name_en, name_ar )")
    .eq("article_id", post.id);

  post.tags = (tagRows ?? [])
    .flatMap((row) => {
      const tag = (row as { tag: Post["tags"][number] | Post["tags"] | null }).tag;
      if (!tag) return [];
      return Array.isArray(tag) ? tag : [tag];
    })
    .filter(Boolean);

  return post;
}));

export const getTranslation = cache(async function getTranslation(
  translationGroupId: string,
  language: Locale
): Promise<{ slug: string; language: Locale } | null> {
  const { data } = await contentDb
    .from("blog_articles")
    .select("slug, language")
    .eq("translation_group_id", translationGroupId)
    .eq("language", language)
    .eq("status", "published")
    .maybeSingle();

  return (data as { slug: string; language: Locale } | null) ?? null;
});

export async function getRelated(post: Post, limit = 3): Promise<PostSummary[]> {
  const { data: links } = await contentDb
    .from("blog_article_links")
    .select("target_article_id")
    .eq("source_article_id", post.id)
    .limit(limit);

  const ids = (links ?? []).map((l) => l.target_article_id);

  if (ids.length) {
    const { data } = await contentDb
      .from("blog_articles")
      .select(SUMMARY_COLUMNS)
      .in("id", ids)
      .eq("status", "published");
    if (data?.length) return data as unknown as PostSummary[];
  }

  if (!post.category) return [];

  const { data: sameCategory } = await contentDb
    .from("blog_articles")
    .select(`${SUMMARY_COLUMNS}, category_id`)
    .eq("language", post.language)
    .eq("status", "published")
    .neq("id", post.id)
    .order("published_at", { ascending: false })
    .limit(limit);

  return (sameCategory ?? []) as unknown as PostSummary[];
}

export const getAllPublished = blogCached("getAllPublished", async function getAllPublished(language: Locale, kind?: ContentKind) {
  let q = contentDb
    .from("blog_articles")
    .select(
      "slug, title, updated_at, published_at, content_kind, translation_group_id, featured_image_alt, media:featured_image_id ( public_url )"
    )
    .eq("language", language)
    .eq("status", "published");

  if (kind) q = q.eq("content_kind", kind);

  const { data, error } = await q.order("published_at", { ascending: false });

  if (error) throw new Error(`blog: ${error.message}`);

  return (data ?? []).map((row) => {
    const media = (row as unknown as { media: { public_url: string } | { public_url: string }[] | null }).media;
    const picked = Array.isArray(media) ? media[0] : media;
    return {
      ...(row as unknown as SitemapRow),
      image: picked?.public_url
        ? { loc: picked.public_url, title: (row as unknown as SitemapRow).title, caption: (row as unknown as SitemapRow).featured_image_alt }
        : null,
    };
  });
});

interface SitemapRow {
  slug: string;
  title: string;
  updated_at: string;
  published_at: string | null;
  content_kind: ContentKind;
  translation_group_id: string;
  featured_image_alt: string | null;
}

export const MIN_INDEXABLE_TAG_ARTICLES = 10;

export const getPublishedTagSlugs = blogCached("getPublishedTagSlugs", async function getPublishedTagSlugs(language: Locale): Promise<string[]> {
  const { data: posts, error } = await contentDb
    .from("blog_articles")
    .select("id")
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", "article");

  if (error) throw new Error(`blog tags: ${error.message}`);

  const ids = (posts ?? []).map((row) => (row as { id: string }).id);
  if (!ids.length) return [];

  const { data: joins, error: joinError } = await contentDb
    .from("blog_article_tags")
    .select("tag:tag_id ( slug )")
    .in("article_id", ids);

  if (joinError) throw new Error(`blog tags: ${joinError.message}`);

  const counts = new Map<string, number>();
  const bump = (slug: string) => counts.set(slug, (counts.get(slug) ?? 0) + 1);
  for (const row of joins ?? []) {
    const tag = (row as { tag: { slug: string } | { slug: string }[] | null }).tag;
    if (!tag) continue;
    if (Array.isArray(tag)) {
      for (const t of tag) bump(t.slug);
    } else {
      bump(tag.slug);
    }
  }
  return [...counts]
    .filter(([, count]) => count >= MIN_INDEXABLE_TAG_ARTICLES)
    .map(([slug]) => slug)
    .sort();
});

export function formatPostDate(iso: string | null, locale: Locale): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function articleSubject(post: Post, canonical: string): Record<string, unknown> | null {
  if (post.content_kind === "legend") {
    return {
      "@type": "Thing",
      "@id": `${canonical}#subject`,
      name: post.title,
      description: post.excerpt,
      subjectOf: { "@id": `${canonical}#article` },
    };
  }
  if (post.content_kind === "extinct" || post.content_kind === "endangered") {
    return {
      "@type": "Thing",
      "@id": `${canonical}#subject`,
      additionalType: "https://schema.org/Taxon",
      name: post.title,
      description: post.excerpt,
      subjectOf: { "@id": `${canonical}#article` },
    };
  }
  return null;
}

export function buildJsonLd(
  post: Post,
  canonical: string,
  section?: { name: string; path: string },
  translation?: { url: string; language: Locale } | null
): Record<string, unknown> {
  const image = post.media?.public_url
    ? {
        "@type": "ImageObject",
        url: post.media.public_url,
        contentUrl: post.media.public_url,
        width: post.media.width ?? undefined,
        height: post.media.height ?? undefined,
        caption: post.featured_image_alt ?? undefined,
        creditText: post.media.attribution ?? undefined,
        ...imageRights({
          locale: post.language,
          licenseUrl: post.media.license_url,
          sourcePage: post.media.source_page,
          author: post.media.author,
        }),
        representativeOfPage: true,
      }
    : undefined;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${canonical}#article`,
      headline: post.seo_title ?? post.title,
      name: post.title,
      description: post.seo_description ?? post.excerpt,
      inLanguage: post.language,
      datePublished: post.published_at,
      dateModified: post.updated_at,
      mainEntityOfPage: canonical,
      url: canonical,
      wordCount: post.word_count ?? undefined,
      keywords: post.keywords?.length ? post.keywords.join(", ") : undefined,
      image,
      articleSection: translatorFor(post.language)(ARTICLE_SECTIONS[post.content_kind].title),
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
      ...contentRights(post.language),
      ...(section ? { breadcrumb: { "@id": `${canonical}#breadcrumb` } } : {}),
      isPartOf: { "@id": websiteId(post.language) },
      ...(post.sources?.length
        ? {
            citation: post.sources
              .filter((source) => source.title || source.url)
              .map((source) => ({
                "@type": "CreativeWork",
                name: source.title ?? source.url,
                url: source.url ?? undefined,
                publisher: source.publisher ?? undefined,
              })),
          }
        : {}),
      ...(translation
        ? post.language === "ar"
          ? { workTranslation: { "@id": `${translation.url}#article` } }
          : { translationOfWork: { "@id": `${translation.url}#article` } }
        : {}),
      ...(articleSubject(post, canonical) ? { about: { "@id": `${canonical}#subject` } } : {}),
    },
  ];

  const subject = articleSubject(post, canonical);
  if (subject) graph.push(subject);

  if (section) {
    graph.push(
      breadcrumbList(
        post.language,
        [{ name: section.name, path: section.path }, { name: post.title }],
        `${canonical}#breadcrumb`
      )
    );
  }

  if (post.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: post.faq.map((entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: { "@type": "Answer", text: entry.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
