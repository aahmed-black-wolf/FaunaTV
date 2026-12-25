import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { ContentPage } from "@/components/layout/content-page";
import { EmptyNotice } from "@/components/common/empty-notice";
import { PageShell } from "@/components/layout/page-shell";
import { ComparisonCard } from "@/components/articles/comparison-card";
import { Pagination } from "@/components/articles/pagination";
import { resolveLocale } from "@/i18n/resolve-locale";
import { clampDescription, readPageParam, listingPath, pageMetadata } from "@/lib/seo/site";
import { collectionPageGraph } from "@/lib/seo/structured-data";
import {
  getComparisons,
  compareIndexPath,
  comparePath,
  COMPARISONS_PAGE_SIZE,
  type ComparisonList,
} from "@/lib/db/knowledge";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";

export const revalidate = 0;

const PATH = "/compare";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const [{ locale: localeParam }, query] = await Promise.all([params, searchParams]);
  const locale = resolveLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "knowledge" });
  const blog = await getTranslations({ locale, namespace: "blog" });
  const description = clampDescription(t("compareLede"));

  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title =
    page > 1 ? `${t("compareTitle")} — ${blog("pageSuffix", { page })}` : t("compareTitle");

  return pageMetadata({ locale, path, title, description });
}

export default async function CompareIndexPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale: localeParam }, query] = await Promise.all([params, searchParams]);
  const locale = resolveLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "knowledge" });
  const blog = await getTranslations({ locale, namespace: "blog" });
  const page = readPageParam(query.page);

  const chrome = await getChromeNav(locale);

  const result = await safe(`compare listing`, () => getComparisons(locale, { page, pageSize: COMPARISONS_PAGE_SIZE }));
  if (result.error) return <ContentUnavailable locale={locale} />;
  const listing: ComparisonList = result.data;
  if (listing.total === 0 || page > listing.totalPages) notFound();

  const comparisons = listing.comparisons;

  const graph = collectionPageGraph({
    locale,
    path: listingPath(PATH, { page: page > 1 ? page : undefined }),
    name: t("compareTitle"),
    description: clampDescription(t("compareLede")),
    trail: [{ name: t("compareTitle") }],
    startPosition: (page - 1) * COMPARISONS_PAGE_SIZE + 1,
    items: comparisons.map((comparison) => ({
      name: comparison.title,
      path: comparePath(locale, comparison.translated_slug),
      image: comparison.media?.public_url,
    })),
  });

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={graph} />
      <ContentPage
        eyebrow={t("compareEyebrow")}
        title={t("compareTitle")}
        lede={t("compareLede")}
      >
        {comparisons.length === 0 ? (
          <EmptyNotice>{t("compareEmpty")}</EmptyNotice>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {comparisons.map((comparison) => (
                <ComparisonCard key={comparison.id} comparison={comparison} locale={locale} vsLabel={t("compareVs")} />
              ))}
            </div>

            <Pagination
              page={listing.page}
              totalPages={listing.totalPages}
              basePath={compareIndexPath(locale)}
              labels={{
                previous: blog("previous"),
                next: blog("next"),
                status: blog("pageStatus", { page: listing.page, total: listing.totalPages }),
              }}
            />
          </>
        )}
      </ContentPage>
    </PageShell>
  );
}
