import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmptyNotice } from "@/components/common/empty-notice";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { ContentPage } from "@/components/layout/content-page";
import { PageShell } from "@/components/layout/page-shell";
import { PostCard } from "@/components/articles/post-card";
import { Pagination } from "@/components/articles/pagination";
import { Link } from "@/components/ui/link";
import { resolveLocale } from "@/i18n/resolve-locale";
import {
  SITE_NAME,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  readPageParam,
  listingPath,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";
import {
  getPostsByTag,
  getTag,
  tagName,
  PAGE_SIZE,
  MIN_INDEXABLE_TAG_ARTICLES,
  type PostList,
} from "@/lib/db/articles";
import { postListingGraph } from "@/lib/articles/listing-json-ld";
import { JsonLd } from "@/components/seo/json-ld";
import { sectionPath } from "@/lib/articles/sections";
import { safe, safeOr } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";

export const revalidate = 0;

type Params = { locale: string; slug: string };

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const [{ locale: localeParam, slug }, query] = await Promise.all([params, searchParams]);
  const locale = resolveLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "blog" });

  const page = readPageParam(query.page);
  const path = listingPath(`/blog/tag/${slug}`, { page: page > 1 ? page : undefined });

  const name = tagName(await safeOr(`tag ${slug}`, () => getTag(slug), null), locale, slug);

  const total = await getPostsByTag(locale, slug, page, PAGE_SIZE)
    .then((listing) => listing.total)
    .catch(() => 0);
  const indexable = total >= MIN_INDEXABLE_TAG_ARTICLES;

  const base = `${t("tagHeading")}: ${name}`;
  const title = page > 1 ? `${base} — ${t("pageSuffix", { page })}` : base;
  const description = clampDescription(`${t("title")} — ${name}. ${t("lede")}`);

  return {
    title,
    description,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: {
      canonical: localizedPath(path, locale),
      languages: languageAlternates(path),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[locale]}`,
      description,
      url: localizedUrl(path, locale),
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE_ALTERNATE[locale],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export default async function BlogTagPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale: localeParam, slug }, query] = await Promise.all([params, searchParams]);
  const locale = resolveLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "blog" });
  const page = readPageParam(query.page);

  const chrome = await getChromeNav(locale);

  const result = await safe(`tag listing ${slug}`, () =>
    Promise.all([getPostsByTag(locale, slug, page, PAGE_SIZE), getTag(slug)])
  );
  if (result.error) return <ContentUnavailable locale={locale} />;
  const [listing, tag]: [PostList, Awaited<ReturnType<typeof getTag>>] = result.data;
  const name = tagName(tag, locale, slug);

  if (listing.total === 0 || page > listing.totalPages) notFound();

  const posts = listing.posts;

  return (
    <PageShell chrome={chrome}>
      <JsonLd
        data={postListingGraph({
          locale,
          basePath: `/blog/tag/${slug}`,
          page,
          title: `${t("tagHeading")}: ${name}`,
          lede: `${t("title")} — ${name}. ${t("lede")}`,
          posts,
          trail: [{ name: t("title"), path: "/blog" }, { name }],
        })}
      />
      <ContentPage
        eyebrow={t("tagHeading")}
        title={name}
        headerExtra={
          <Link
            href={sectionPath(locale, "article")}
            className="mt-5 inline-block text-body font-semibold text-neutral-400 transition-colors hover:text-accent-gold"
          >
            {t("backToBlog")}
          </Link>
        }
      >
        {posts.length === 0 ? (
          <EmptyNotice>{listing ? t("emptyTag") : t("unavailable")}</EmptyNotice>
        ) : (
          <>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} locale={locale} />
              ))}
            </div>

            {(
              <Pagination
                page={listing.page}
                totalPages={listing.totalPages}
                basePath={`/blog/tag/${slug}`}
                labels={{
                  previous: t("previous"),
                  next: t("next"),
                  status: t("pageStatus", { page: listing.page, total: listing.totalPages }),
                }}
              />
            )}
          </>
        )}
      </ContentPage>
    </PageShell>
  );
}
