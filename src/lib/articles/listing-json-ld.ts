import { collectionPageGraph, type Crumb } from "@/lib/seo/structured-data";
import type { Locale } from "@/i18n/routing";
import { clampDescription, listingPath } from "@/lib/seo/site";
import { postPath } from "@/lib/articles/sections";
import { PAGE_SIZE, type PostSummary } from "@/lib/db/articles";

export function postListingGraph(options: {
  locale: Locale;
  basePath: string;
  page: number;
  title: string;
  lede: string;
  posts: PostSummary[];
  trail?: Crumb[];
}): Record<string, unknown> {
  return collectionPageGraph({
    locale: options.locale,
    path: listingPath(options.basePath, {
      page: options.page > 1 ? options.page : undefined,
    }),
    name: options.title,
    description: clampDescription(options.lede),
    trail: options.trail ?? [{ name: options.title }],
    startPosition: (options.page - 1) * PAGE_SIZE + 1,
    items: options.posts.map((post) => ({
      name: post.title,
      path: postPath(options.locale, post.content_kind, post.slug),
      image: post.media?.public_url,
    })),
  });
}
