import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { resolveLocale } from "@/i18n/resolve-locale";
import type { Locale } from "@/i18n/routing";
import { articleMetadata, translationOf } from "@/lib/articles/article-metadata";
import { ARTICLE_SECTIONS, postPath, type ContentKind } from "@/lib/articles/sections";
import { safe } from "@/lib/cache/safe";
import { buildJsonLd, getPost, getRelated, postGone, type Post } from "@/lib/db/articles";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { canonicalUrl } from "@/lib/seo/site";
import { ArticleByline } from "./article-byline";
import { EventFacts } from "./event-facts";
import { PostBody } from "./post-body";
import { WatchOnFaunaTv } from "./watch-on-fauna-tv";

export type DetailPageProps = { params: Promise<{ locale: string; slug: string }> };

async function readPost(kind: ContentKind, params: DetailPageProps["params"]) {
  const { locale: localeParam, slug: rawSlug } = await params;
  const locale = resolveLocale(localeParam);
  const slug = decodeURIComponent(rawSlug);
  const result = await safe(`${kind} ${slug}`, () => getPost(locale, slug, kind));
  return { locale, slug, result };
}

export async function articleDetailMetadata(
  kind: ContentKind,
  { params }: DetailPageProps
): Promise<Metadata> {
  const { locale, result } = await readPost(kind, params);
  if (result.error) return unavailableMetadata(locale);
  return result.data ? articleMetadata(result.data) : {};
}

/**
 * Runs the 404 and redirect checks in the layout, because once the page starts streaming
 * the response status can no longer change.
 */
export async function ArticleGuard({
  kind,
  params,
  children,
}: DetailPageProps & { kind: ContentKind; children: ReactNode }) {
  const { locale, slug, result } = await readPost(kind, params);
  if (!result.error && !result.data) await postGone(locale, kind, slug);
  return children;
}

async function LegendLink({ post, locale }: { post: Post; locale: Locale }) {
  if (!post.faunatv_legend_slug) return null;
  const t = await getTranslations({ locale, namespace: "knowledge" });
  return (
    <div className="mt-6">
      <WatchOnFaunaTv
        legendSlug={post.faunatv_legend_slug}
        isPremium={post.faunatv_is_premium}
        locale={locale}
        label={t("watchOnFaunaTv")}
      />
    </div>
  );
}

export async function ArticleDetailPage({ kind, params }: DetailPageProps & { kind: ContentKind }) {
  const { locale, slug, result } = await readPost(kind, params);
  if (result.error) return <ContentUnavailable locale={locale} />;

  const post = result.data ?? (await postGone(locale, kind, slug));
  const section = ARTICLE_SECTIONS[kind];
  const [t, chrome, related, translation] = await Promise.all([
    getTranslations({ locale }),
    getChromeNav(locale),
    getRelated(post),
    translationOf(post),
  ]);

  return (
    <PageShell chrome={chrome}>
      <JsonLd
        data={buildJsonLd(
          post,
          canonicalUrl(postPath(locale, kind, post.slug)),
          { name: t(section.title), path: section.path },
          translation
        )}
      />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <PostBody
          post={post}
          locale={locale}
          backHref={section.path}
          backLabel={t(section.back)}
          related={related}
          byline={kind === "article" ? <ArticleByline /> : undefined}
          headerExtra={
            kind === "event" ? (
              <EventFacts post={post} />
            ) : kind === "legend" ? (
              <LegendLink post={post} locale={locale} />
            ) : undefined
          }
        />
      </main>
    </PageShell>
  );
}
