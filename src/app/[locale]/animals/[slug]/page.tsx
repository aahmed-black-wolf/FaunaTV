import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { SkeletonImage } from "@/components/common/skeleton-image";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbList } from "@/lib/seo/structured-data";
import { Link } from "@/components/ui/link";
import { RelatedRail } from "@/components/articles/related-rail";
import { WatchOnFaunaTv } from "@/components/articles/watch-on-fauna-tv";
import { ORGANIZATION_ID, contentRights, imageRights, websiteId } from "@/lib/seo/entity";
import { resolveLocale } from "@/i18n/resolve-locale";
import { canonicalUrl, openGraphFor, pairAlternates, twitterFor } from "@/lib/seo/site";
import {
  animalPath,
  animalsIndexPath,
  getAnimal,
  getAnimalTranslation,
  entityGone,
  getRelatedEntities,
  type Measurement,
} from "@/lib/db/knowledge";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

type Params = { locale: string; slug: string };

function formatMeasurement(m: Measurement, unitLabel: string, unknownLabel: string): string {
  if (m.min != null && m.max != null && m.min !== m.max) return `${m.min}–${m.max} ${unitLabel}`;
  if (m.max != null) return `${m.max} ${unitLabel}`;
  if (m.min != null) return `${m.min} ${unitLabel}`;
  return m.note ?? unknownLabel;
}

function animalTitle(
  locale: "ar" | "en",
  animal: { seo_title: string | null; common_name: string }
): string {
  const base = animal.seo_title ?? animal.common_name;
  if (locale !== "ar" || base.includes("معلومات")) return base;
  return `معلومات عن ${base}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const result = await safe(`animal ${slug}`, () => getAnimal(locale, decodeURIComponent(slug)));
  if (result.error) return unavailableMetadata(locale);
  const animal = result.data;
  if (!animal) return {};

  const title = animalTitle(locale, animal);
  const description = animal.seo_description ?? animal.summary;

  const canonical = canonicalUrl(animalPath(locale, animal.translated_slug));

  const otherLocale = locale === "en" ? "ar" : "en";
  const other = await getAnimalTranslation(animal.id, otherLocale);

  const languages = pairAlternates({
    [locale]: canonical,
    ...(other ? { [otherLocale]: canonicalUrl(animalPath(otherLocale, other.slug)) } : {}),
  } as { ar?: string; en?: string });

  const images = animal.media?.public_url
    ? [{ url: animal.media.public_url, alt: animal.image_alt ?? animal.common_name }]
    : null;

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: openGraphFor({
      locale,
      title,
      description,
      url: canonical,
      type: "article",
      images,
      publishedTime: animal.published_at,
      modifiedTime: animal.updated_at,
    }),
    twitter: twitterFor({ title, description, images }),
    keywords: animal.keywords?.length ? animal.keywords : undefined,
    robots: { index: true, follow: true },
  };
}

function Fact({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 border-b border-edge-hairline py-3">
      <dt className="text-micro font-bold uppercase tracking-wide text-neutral-500">{label}</dt>
      <dd className="text-sm text-neutral-200">{value}</dd>
    </div>
  );
}

function ProseSection({ heading, text }: { heading: string; text: string | null }) {
  if (!text) return null;
  return (
    <section className="mt-10">
      <h2 className="font-heading text-xl font-bold text-white">{heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-neutral-300">{text}</p>
    </section>
  );
}

export default async function AnimalProfilePage({ params }: { params: Promise<Params> }) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "knowledge" });

  const [result, chrome] = await Promise.all([
    safe(`animal ${slug}`, () => getAnimal(locale, decodeURIComponent(slug))),
    getChromeNav(locale),
  ]);
  if (result.error) return <ContentUnavailable locale={locale} />;
  const found = result.data;

  const animal = found ?? (await entityGone("animal", locale, decodeURIComponent(slug)));

  const related = await getRelatedEntities("animal", animal.id, locale);

  const canonical = canonicalUrl(animalPath(locale, animal.translated_slug));

  const image = animal.media?.public_url
    ? {
        "@type": "ImageObject",
        url: animal.media.public_url,
        width: animal.media.width ?? undefined,
        height: animal.media.height ?? undefined,
        caption: animal.image_alt ?? undefined,
        creditText: animal.media.attribution ?? undefined,
        ...imageRights({
          locale,
          licenseUrl: animal.media.license_url,
          sourcePage: animal.media.source_page,
          author: animal.media.author,
        }),
      }
    : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: animalTitle(locale, animal).slice(0, 110),
        description: animal.seo_description ?? animal.summary,
        inLanguage: locale,
        url: canonical,
        mainEntityOfPage: canonical,
        image,
        datePublished: animal.published_at ?? undefined,
        dateModified: animal.updated_at,
        keywords: animal.keywords?.length ? animal.keywords.join(", ") : undefined,
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        ...contentRights(locale),
        isPartOf: { "@id": websiteId(locale) },
        about: { "@id": `${canonical}#animal` },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        citation: animal.sources.length
          ? animal.sources.map((source) => ({
              "@type": "CreativeWork",
              name: source.title,
              url: source.url ?? undefined,
              publisher: source.publisher ?? undefined,
            }))
          : undefined,
      },
      {
        "@type": "Thing",
        "@id": `${canonical}#animal`,
        additionalType: "https://schema.org/Taxon",
        name: animal.common_name,
        alternateName: animal.scientific_name ?? undefined,
        description: animal.summary,
        image: animal.media?.public_url ?? undefined,
        subjectOf: { "@id": `${canonical}#article` },
        ...(animal.scientific_name
          ? { taxonRank: animal.taxon_species ? "species" : "genus" }
          : {}),
        ...(() => {
          const lineage = [
            animal.taxon_class,
            animal.taxon_order,
            animal.taxon_family,
            animal.taxon_genus,
          ].filter((rank): rank is string => Boolean(rank?.trim()));
          return lineage.length ? { parentTaxon: lineage } : {};
        })(),
      },
      breadcrumbList(
        locale,
        [
          { name: (await getTranslations({ locale }))("knowledge.animalsTitle"), path: "/animals" },
          { name: animal.common_name },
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
            href={animalsIndexPath(locale)}
            className="text-micro font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
          >
            {t("animalsTitle")}
          </Link>

          <header className="mt-6">
            <h1 className="font-heading text-3xl font-black leading-tight text-white md:text-5xl">
              {animal.common_name}
            </h1>
            {animal.scientific_name && (
              <p className="mt-2 text-base italic text-neutral-400">{animal.scientific_name}</p>
            )}
            {animal.conservation_status && (
              <span className="mt-4 inline-block rounded-full bg-accent-gold px-3 py-1 text-micro font-bold text-background">
                {t("conservationStatusLabel")}: {animal.conservation_status}
              </span>
            )}
          </header>

          {animal.media?.public_url && (
            <figure className="mt-8">
              <div className="relative">
                <SkeletonImage
                  src={animal.media.public_url}
                  alt={animal.image_alt ?? ""}
                  width={animal.media.width ?? 1200}
                  height={animal.media.height ?? 800}
                  priority
                  placeholderClassName="rounded-2xl"
                  className="w-full rounded-2xl border border-edge-hairline object-cover"
                />
              </div>
              {animal.media.attribution && (
                <figcaption className="mt-3 text-micro leading-relaxed text-neutral-500">
                  {animal.media.source_page ? (
                    <a
                      href={animal.media.source_page}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
                    >
                      {animal.media.attribution}
                    </a>
                  ) : (
                    animal.media.attribution
                  )}
                </figcaption>
              )}
            </figure>
          )}

          {animal.faunatv_legend_slug && (
            <div className="mt-8">
              <WatchOnFaunaTv
                legendSlug={animal.faunatv_legend_slug}
                isPremium={false}
                locale={locale}
                label={t("watchOnFaunaTv")}
              />
            </div>
          )}

          <p className="mt-8 text-base leading-relaxed text-neutral-300">{animal.summary}</p>

          <dl className="mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            <Fact
              label={t("taxonomyHeading")}
              value={[animal.taxon_class, animal.taxon_order, animal.taxon_family, animal.taxon_genus]
                .filter(Boolean)
                .join(" • ") || null}
            />
            <Fact
              label={t("weightLabel")}
              value={formatMeasurement(animal.weight, "kg", "").trim() || null}
            />
            <Fact
              label={t("lengthLabel")}
              value={formatMeasurement(animal.length, "cm", "").trim() || null}
            />
            <Fact
              label={t("heightLabel")}
              value={formatMeasurement(animal.height, "cm", "").trim() || null}
            />
            <Fact
              label={t("lifespanLabel")}
              value={
                animal.lifespan_wild_years != null || animal.lifespan_max_years != null
                  ? [
                      animal.lifespan_wild_years != null ? `${animal.lifespan_wild_years}y (wild)` : null,
                      animal.lifespan_max_years != null ? `${animal.lifespan_max_years}y (max documented)` : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")
                  : animal.lifespan_note
              }
            />
            <Fact
              label={t("speedLabel")}
              value={animal.top_speed_kmh != null ? `${animal.top_speed_kmh} km/h` : animal.speed_note}
            />
            {(animal.bite_force_psi != null || animal.bite_force_note) && (
              <Fact
                label={t("biteForceLabel")}
                value={animal.bite_force_psi != null ? `${animal.bite_force_psi} PSI` : animal.bite_force_note}
              />
            )}
            {animal.is_venomous && <Fact label={t("biteForceLabel")} value={animal.venom_note ?? "Venomous"} />}
          </dl>

          <ProseSection heading={t("habitatHeading")} text={[animal.habitat, animal.distribution].filter(Boolean).join(" ") || null} />
          <ProseSection heading={t("dietHeading")} text={[animal.diet, animal.hunting_behaviour].filter(Boolean).join(" ") || null} />
          <ProseSection heading={t("threatsHeading")} text={[animal.predators, animal.threats].filter(Boolean).join(" ") || null} />
          <ProseSection heading={t("defensesHeading")} text={animal.defences} />
          <ProseSection heading={t("sensesHeading")} text={[animal.senses, animal.abilities].filter(Boolean).join(" ") || null} />
          <ProseSection
            heading={t("reproductionHeading")}
            text={[animal.reproduction, animal.social_behaviour].filter(Boolean).join(" ") || null}
          />

          {animal.facts.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-bold text-white">{t("factsHeading")}</h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-neutral-300">
                {animal.facts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </section>
          )}

          {animal.sources.length > 0 && (
            <section className="mt-12 rounded-2xl border border-edge-hairline bg-white/[0.02] p-6">
              <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-neutral-300">Sources</h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-neutral-500">
                {animal.sources.map((source, i) => (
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
