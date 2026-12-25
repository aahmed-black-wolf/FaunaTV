import "server-only";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getTranslation, type Post } from "@/lib/db/articles";
import { canonicalUrl, openGraphFor, pairAlternates, twitterFor } from "@/lib/seo/site";
import { postPath } from "./sections";

export async function translationOf(post: Post): Promise<{ url: string; language: Locale } | null> {
  const language: Locale = post.language === "en" ? "ar" : "en";
  const sibling = await getTranslation(post.translation_group_id, language);
  return sibling
    ? { url: canonicalUrl(postPath(language, post.content_kind, sibling.slug)), language }
    : null;
}

export async function articleMetadata(post: Post): Promise<Metadata> {
  const title = post.seo_title ?? post.title;
  const description = post.seo_description ?? post.excerpt;
  const canonical = canonicalUrl(postPath(post.language, post.content_kind, post.slug));
  const translation = await translationOf(post);
  const images = post.media?.public_url
    ? [{ url: post.media.public_url, alt: post.featured_image_alt ?? title }]
    : null;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: pairAlternates({
        [post.language]: canonical,
        ...(translation ? { [translation.language]: translation.url } : {}),
      }),
    },
    openGraph: openGraphFor({
      locale: post.language,
      title: post.og_title ?? title,
      description: post.og_description ?? description,
      url: canonical,
      type: "article",
      images,
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
    }),
    twitter: twitterFor({ title, description, images }),
    keywords: post.keywords?.length ? post.keywords : undefined,
  };
}
