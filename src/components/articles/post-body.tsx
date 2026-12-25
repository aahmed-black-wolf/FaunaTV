import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "@/components/ui/link";
import { PostCard } from "./post-card";
import { ArticleImage } from "./article-image";
import { readingTime } from "@/i18n/taxonomy";
import { tagPath } from "@/lib/articles/sections";
import { remarkHeadingId } from "@/lib/articles/post-markdown";
import type { Locale } from "@/i18n/routing";
import { formatPostDate, type Post, type PostSummary } from "@/lib/db/articles";

export function PostBody({
  post,
  locale,
  backHref,
  backLabel,
  byline,
  headerExtra,
  related,
}: {
  post: Post;
  locale: Locale;
  backHref: string;
  backLabel: string;
  byline?: ReactNode;
  headerExtra?: ReactNode;
  related: PostSummary[];
}) {
  const t = useTranslations("blog");

  return (
    <article className="relative mx-auto w-full max-w-3xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
      <Link
        href={backHref}
        className="text-micro font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
      >
        {backLabel}
      </Link>

      <header className="mt-6">
        <h1 className="font-heading text-3xl font-black leading-tight text-white md:text-5xl">{post.title}</h1>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
          {post.category && (
            <span className="font-semibold text-accent-gold">
              {locale === "ar" ? post.category.name_ar : post.category.name_en}
            </span>
          )}
          {post.published_at && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={post.published_at}>{formatPostDate(post.published_at, locale)}</time>
            </>
          )}
          {post.reading_minutes ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{readingTime(post.reading_minutes, locale)}</span>
            </>
          ) : null}
        </div>

        {byline}
      </header>

      {headerExtra}

      <ArticleImage
        articleId={post.id}
        url={post.media?.public_url ?? null}
        alt={post.featured_image_alt ?? ""}
        width={post.media?.width ?? null}
        height={post.media?.height ?? null}
        attribution={post.media?.attribution ?? null}
        sourcePage={post.media?.source_page ?? null}
      />

      {post.key_takeaways?.length > 0 && (
        <aside className="mt-12 rounded-2xl border border-accent-gold/25 bg-accent-gold/[0.04] p-6">
          <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-accent-gold">
            {t("keyTakeawaysHeading")}
          </h2>
          <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-neutral-300">
            {post.key_takeaways.map((takeaway, i) => (
              <li key={i}>{takeaway}</li>
            ))}
          </ul>
        </aside>
      )}

      <div className="prose prose-invert mt-12 max-w-none prose-headings:font-heading prose-headings:text-white prose-a:text-accent-gold prose-a:no-underline hover:prose-a:underline prose-strong:text-white prose-code:text-accent-gold-bright prose-blockquote:border-accent-gold/40 prose-th:text-white">
        <ReactMarkdown remarkPlugins={[remarkGfm, remarkHeadingId]}>{post.content}</ReactMarkdown>
      </div>

      {post.faq?.length > 0 && (
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-white">{t("faqHeading")}</h2>
          <div className="mt-6 divide-y divide-white/8 border-y border-edge-hairline">
            {post.faq.map((entry, i) => (
              <div key={i} className="py-5">
                <h3 className="font-semibold text-white">{entry.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{entry.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {post.tags?.length > 0 && (
        <section className="mt-12">
          <h2 className="sr-only">{t("tagsHeading")}</h2>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag.slug}
                href={tagPath(locale, tag.slug)}
                className="inline-flex items-center rounded-full border border-edge bg-white/[0.04] px-3 py-1 text-micro font-semibold text-neutral-300 transition-colors hover:border-accent-gold/40 hover:text-accent-gold"
              >
                {locale === "ar" ? tag.name_ar : tag.name_en}
              </Link>
            ))}
          </div>
        </section>
      )}

      {post.sources?.length > 0 && (
        <section className="mt-12 rounded-2xl border border-edge-hairline bg-white/[0.02] p-6">
          <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-neutral-300">{t("sourcesHeading")}</h2>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-neutral-500">
            {post.sources.map((source, i) => (
              <li key={i}>
                {source.url ? (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
                  >
                    {source.title}
                  </a>
                ) : (
                  <span className="text-neutral-400">{source.title}</span>
                )}
                {source.publisher && <span> — {source.publisher}</span>}
                {source.note && <span className="block text-neutral-600">{source.note}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-white">{t("relatedHeading")}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.id} post={item} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
