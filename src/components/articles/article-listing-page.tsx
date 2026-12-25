import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { EmptyNotice } from "@/components/common/empty-notice";
import { ContentPage } from "@/components/layout/content-page";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { resolveLocale } from "@/i18n/resolve-locale";
import { postListingGraph } from "@/lib/articles/listing-json-ld";
import { ARTICLE_SECTIONS, sectionPath, type ContentKind } from "@/lib/articles/sections";
import { safe } from "@/lib/cache/safe";
import { getPosts, PAGE_SIZE } from "@/lib/db/articles";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { clampDescription, listingPath, pageMetadata, readPageParam } from "@/lib/seo/site";
import { Pagination } from "./pagination";
import { PostCard } from "./post-card";

export type ListingPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function articleListingMetadata(
  kind: ContentKind,
  { params, searchParams }: ListingPageProps
): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const page = readPageParam((await searchParams).page);
  const t = await getTranslations({ locale });
  const section = ARTICLE_SECTIONS[kind];

  return pageMetadata({
    locale,
    path: listingPath(section.path, { page: page > 1 ? page : undefined }),
    title:
      page > 1 ? `${t(section.title)} — ${t("blog.pageSuffix", { page })}` : t(section.title),
    description: clampDescription(t(section.lede)),
  });
}

export async function ArticleListingPage({
  kind,
  params,
  searchParams,
}: ListingPageProps & { kind: ContentKind }) {
  const locale = resolveLocale((await params).locale);
  const page = readPageParam((await searchParams).page);
  const section = ARTICLE_SECTIONS[kind];

  const [t, chrome, result] = await Promise.all([
    getTranslations({ locale }),
    getChromeNav(locale),
    safe(`${kind} listing`, () => getPosts(locale, page, PAGE_SIZE, kind)),
  ]);
  if (result.error) return <ContentUnavailable locale={locale} />;

  const { posts, total, totalPages } = result.data;
  if (total === 0 || page > totalPages) notFound();

  return (
    <PageShell chrome={chrome}>
      <JsonLd
        data={postListingGraph({
          locale,
          basePath: section.path,
          page,
          title: t(section.title),
          lede: t(section.lede),
          posts,
        })}
      />
      <ContentPage eyebrow={t(section.eyebrow)} title={t(section.title)} lede={t(section.lede)}>
        {posts.length === 0 ? (
          <EmptyNotice>{t(section.empty)}</EmptyNotice>
        ) : (
          <>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} locale={locale} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={totalPages}
              basePath={sectionPath(locale, kind)}
              labels={{
                previous: t("blog.previous"),
                next: t("blog.next"),
                status: t("blog.pageStatus", { page, total: totalPages }),
              }}
            />
          </>
        )}
      </ContentPage>
    </PageShell>
  );
}
