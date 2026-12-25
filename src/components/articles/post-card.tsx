import { ContentCard } from "@/components/common/content-card";
import type { Locale } from "@/i18n/routing";
import { postPath } from "@/lib/articles/sections";
import { formatPostDate, type PostSummary } from "@/lib/db/articles";
import { readingTime } from "@/i18n/taxonomy";

export function PostCard({
  post,
  locale,
}: {
  post: PostSummary;
  locale: Locale;
}) {
  return (
    <ContentCard
      href={postPath(locale, post.content_kind, post.slug)}
      label={post.title}
      title={post.title}
      media={{ src: post.media?.public_url, alt: post.featured_image_alt ?? post.title }}
      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
      eyebrow={
        post.category && (
          <span className="text-micro font-bold tracking-[0.2em] text-accent-gold">
            {locale === "ar" ? post.category.name_ar : post.category.name_en}
          </span>
        )
      }
    >
      {post.excerpt && (
        <p className="line-clamp-3 text-body leading-body text-neutral-400">{post.excerpt}</p>
      )}

      <p className="mt-auto pt-2 text-micro font-semibold tracking-wide text-neutral-500">
        {post.published_at && (
          <time dateTime={post.published_at}>{formatPostDate(post.published_at, locale)}</time>
        )}
        {post.reading_minutes ? ` · ${readingTime(post.reading_minutes, locale)}` : ""}
      </p>
    </ContentCard>
  );
}
