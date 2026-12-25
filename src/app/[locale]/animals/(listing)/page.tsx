import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { animalGroupLabel } from "@/i18n/taxonomy";
import { ContentPage } from "@/components/layout/content-page";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { EmptyNotice } from "@/components/common/empty-notice";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { AnimalCard } from "@/components/articles/animal-card";
import { Pagination } from "@/components/articles/pagination";
import { Link } from "@/components/ui/link";
import { resolveLocale } from "@/i18n/resolve-locale";
import {
  clampDescription,
  readPageParam,
  readStringParam,
  listingPath,
  pageMetadata,
} from "@/lib/seo/site";
import { collectionPageGraph } from "@/lib/seo/structured-data";
import {
  getAnimals,
  getAnimalGroups,
  animalsIndexPath,
  animalPath,
  ANIMALS_PAGE_SIZE,
  type AnimalList,
} from "@/lib/db/knowledge";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";

export const revalidate = 0;

const PATH = "/animals";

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
  const description = clampDescription(t("animalsLede"));

  const page = readPageParam(query.page);
  const group = readStringParam(query.group);
  const path = listingPath(PATH, { group, page: page > 1 ? page : undefined });

  const parts = [t("animalsTitle")];
  if (group) parts.push(animalGroupLabel(group, locale));
  if (page > 1) parts.push(blog("pageSuffix", { page }));
  const title = parts.join(" — ");

  return pageMetadata({ locale, path, title, description });
}

export default async function AnimalsIndexPage({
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
  const group = readStringParam(query.group);

  const chrome = await getChromeNav(locale);

  const result = await safe("animals listing", () =>
    Promise.all([getAnimals(locale, { page, group, pageSize: ANIMALS_PAGE_SIZE }), getAnimalGroups()])
  );
  if (result.error) return <ContentUnavailable locale={locale} />;
  const [listing, groups]: [AnimalList, Array<{ group: string; count: number }>] = result.data;

  if (group && !groups.some((g) => g.group === group)) notFound();
  if (page > listing.totalPages) notFound();

  const animals = listing.animals;
  const groupLabel = group ? animalGroupLabel(group, locale) : null;

  const graph = collectionPageGraph({
    locale,
    path: listingPath(PATH, { group, page: page > 1 ? page : undefined }),
    name: groupLabel ? `${t("animalsTitle")} — ${groupLabel}` : t("animalsTitle"),
    description: clampDescription(t("animalsLede")),
    trail: [{ name: t("animalsTitle") }],
    startPosition: (page - 1) * ANIMALS_PAGE_SIZE + 1,
    items: animals.map((animal) => ({
      name: animal.common_name,
      path: animalPath(locale, animal.translated_slug),
      image: animal.media?.public_url,
    })),
  });

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={graph} />
      <ContentPage
        eyebrow={t("animalsEyebrow")}
        title={t("animalsTitle")}
        lede={t("animalsLede")}
      >
        {groups.length > 0 && (
          <nav
            aria-label={t("animalGroupAll")}
            className="mt-10 flex flex-wrap gap-2.5"
          >
            <Link
              href={animalsIndexPath(locale)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                !group
                  ? "chip-luxe-active"
                  : "chip-luxe"
              }`}
            >
              {t("animalGroupAll")}
            </Link>
            {groups.map((g) => (
              <Link
                key={g.group}
                href={`${animalsIndexPath(locale)}?group=${encodeURIComponent(g.group)}`}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  group === g.group
                    ? "chip-luxe-active"
                    : "chip-luxe"
                }`}
              >
                {animalGroupLabel(g.group, locale)} <span className="opacity-60">({g.count})</span>
              </Link>
            ))}
          </nav>
        )}

        {animals.length === 0 ? (
          <EmptyNotice>{t("animalsEmpty")}</EmptyNotice>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {animals.map((animal) => (
                <AnimalCard key={animal.id} animal={animal} locale={locale} />
              ))}
            </div>

            <Pagination
              page={listing.page}
              totalPages={listing.totalPages}
              basePath={animalsIndexPath(locale)}
              extraQuery={{ group }}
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
