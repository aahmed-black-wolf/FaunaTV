import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { SkeletonImage } from "@/components/common/skeleton-image";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbList } from "@/lib/seo/structured-data";
import { Link } from "@/components/ui/link";
import { Badge } from "@/components/ui/badge";
import { RelatedRail } from "@/components/articles/related-rail";
import { WatchOnFaunaTv } from "@/components/articles/watch-on-fauna-tv";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import { resolveLocale } from "@/i18n/resolve-locale";
import { canonicalUrl, openGraphFor, pairAlternates, twitterFor } from "@/lib/seo/site";
import {
  animalPath,
  comparePath,
  compareIndexPath,
  getComparison,
  getComparisonTranslation,
  entityGone,
  getRelatedEntities,
  type AnimalSummary,
} from "@/lib/db/knowledge";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

type Params = { locale: string; slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const result = await safe(`comparison ${slug}`, () => getComparison(locale, decodeURIComponent(slug)));
  if (result.error) return unavailableMetadata(locale);
  const comparison = result.data;
  if (!comparison) return {};

  const title = comparison.seo_title ?? comparison.title;
  const description = comparison.seo_description ?? comparison.summary;

  const canonical = canonicalUrl(comparePath(locale, comparison.translated_slug));

  const otherLocale = locale === "en" ? "ar" : "en";
  const other = await getComparisonTranslation(comparison.id, otherLocale);

  const languages = pairAlternates({
    [locale]: canonical,
    ...(other ? { [otherLocale]: canonicalUrl(comparePath(otherLocale, other.slug)) } : {}),
  } as { ar?: string; en?: string });

  const images = comparison.media?.public_url
    ? [{ url: comparison.media.public_url, alt: comparison.image_alt ?? comparison.title }]
    : null;

  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical, languages },
    openGraph: openGraphFor({
      locale,
      title,
      description,
      url: canonical,
      type: "article",
      images,
      publishedTime: comparison.published_at,
      modifiedTime: comparison.updated_at,
    }),
    twitter: twitterFor({ title, description, images }),
    keywords: comparison.keywords?.length ? comparison.keywords : undefined,
  };
}

function ProseSection({ heading, text }: { heading?: string; text: string | null }) {
  if (!text) return null;
  return (
    <section className="mt-10">
      {heading && <h2 className="font-heading text-xl font-bold text-white">{heading}</h2>}
      <p className="mt-3 text-sm leading-relaxed text-neutral-300">{text}</p>
    </section>
  );
}

function AnimalSide({ animal, locale }: { animal: AnimalSummary | null; locale: Locale }) {
  if (!animal) return <div className="flex-1" />;
  return (
    <Link href={animalPath(locale, animal.translated_slug)} className="group flex-1">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-edge-hairline bg-white/[0.03]">
        {animal.media?.public_url ? (
          <SkeletonImage
            src={animal.media.public_url}
            alt={animal.image_alt ?? ""}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.03]"
          />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-accent-gold/12 to-transparent" />
        )}
        {animal.conservation_status && (
          <Badge tone="solid" className="absolute end-3 top-3">
            {animal.conservation_status}
          </Badge>
        )}
      </div>
      <h2 className="mt-4 font-heading text-xl font-bold text-white transition-colors group-hover:text-accent-gold">
        {animal.common_name}
      </h2>
      {animal.scientific_name && <p className="mt-1 text-xs italic text-neutral-500">{animal.scientific_name}</p>}
    </Link>
  );
}

export default async function ComparisonProfilePage({ params }: { params: Promise<Params> }) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "knowledge" });

  const [result, chrome] = await Promise.all([
    safe(`comparison ${slug}`, () => getComparison(locale, decodeURIComponent(slug))),
    getChromeNav(locale),
  ]);
  if (result.error) return <ContentUnavailable locale={locale} />;
  const found = result.data;

  const comparison = found ?? (await entityGone("comparison", locale, decodeURIComponent(slug)));

  const related = await getRelatedEntities("comparison", comparison.id, locale);

  const canonical = canonicalUrl(comparePath(locale, comparison.translated_slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#comparison`,
        name: comparison.title,
        description: comparison.seo_description ?? comparison.summary,
        url: canonical,
        image: comparison.media?.public_url ?? undefined,
        inLanguage: locale,
        isPartOf: { "@id": websiteId(locale) },
        publisher: { "@id": ORGANIZATION_ID },
        ...contentRights(locale),
        datePublished: comparison.published_at ?? undefined,
        dateModified: comparison.updated_at,
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        about: [comparison.animal_a, comparison.animal_b]
          .filter((a): a is AnimalSummary => Boolean(a))
          .map((a) => ({
            "@type": "Thing",
            additionalType: "https://schema.org/Taxon",
            name: a.common_name,
            alternateName: a.scientific_name ?? undefined,
            url: canonicalUrl(animalPath(locale, a.translated_slug)),
            image: a.media?.public_url ?? undefined,
          })),
      },
      breadcrumbList(
        locale,
        [
          { name: (await getTranslations({ locale }))("knowledge.compareTitle"), path: "/compare" },
          { name: comparison.title },
        ],
        `${canonical}#breadcrumb`
      ),
    ],
  };

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={jsonLd} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <article className="relative mx-auto w-full max-w-4xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
          <Link
            href={compareIndexPath(locale)}
            className="text-micro font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
          >
            {t("compareTitle")}
          </Link>

          <h1 className="mt-6 font-heading text-3xl font-black leading-tight text-white md:text-5xl">
            {comparison.title}
          </h1>

          <div className="relative mt-10 flex items-start gap-4 sm:gap-8">
            <AnimalSide animal={comparison.animal_a} locale={locale} />
            <span
              aria-hidden="true"
              className="mt-[calc(50%-1.25rem)] flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-gold text-xs font-black uppercase tracking-wide text-background"
            >
              {t("compareVs")}
            </span>
            <AnimalSide animal={comparison.animal_b} locale={locale} />
          </div>

          {comparison.faunatv_legend_slug && (
            <div className="mt-8">
              <WatchOnFaunaTv
                legendSlug={comparison.faunatv_legend_slug}
                isPremium={false}
                locale={locale}
                label={t("watchOnFaunaTv")}
              />
            </div>
          )}

          <p className="mt-8 text-base leading-relaxed text-neutral-300">{comparison.summary}</p>

          <ProseSection heading={t("keyDifferencesHeading")} text={comparison.key_differences} />
          <ProseSection heading={t("similaritiesHeading")} text={comparison.similarities} />
          <ProseSection text={comparison.body} />

          {comparison.sources.length > 0 && (
            <section className="mt-12 rounded-2xl border border-edge-hairline bg-white/[0.02] p-6">
              <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-neutral-300">Sources</h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-neutral-500">
                {comparison.sources.map((source, i) => (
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
                  </li>
                ))}
              </ul>
            </section>
          )}

          <RelatedRail
            related={related}
            locale={locale}
            labels={{
              articles: t("relatedArticlesHeading"),
              events: t("relatedEventsHeading"),
              legends: t("relatedLegendsHeading"),
              animals: t("relatedAnimalsHeading"),
              comparisons: t("relatedComparisonsHeading"),
            }}
          />
        </article>
      </main>
    </PageShell>
  );
}
