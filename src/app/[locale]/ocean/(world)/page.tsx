import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { EmptyNotice } from "@/components/common/empty-notice";
import { OceanHero, type OceanStat } from "@/components/ocean/ocean-hero";
import { DepthMeter, OceanZone } from "@/components/ocean/ocean-chrome";
import {
  DispatchCard,
  DuelCard,
  LegendTile,
  OceanLink,
  SpeciesCard,
  WorldDoorway,
} from "@/components/ocean/ocean-cards";
import { getHomeFeed } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";
import { unavailableMetadata } from "@/lib/seo/unavailable-metadata";
import { getOceanWorld, OCEAN_CLADES } from "@/lib/ocean/content";
import type { OceanSpecies } from "@/lib/db/ocean";
import { formatDepth, OCEAN_ZONES, zoneLabel } from "@/lib/ocean/zones";
import { collectionPageGraph, type ListingItem } from "@/lib/seo/structured-data";
import { postPath } from "@/lib/articles/sections";
import { animalPath } from "@/lib/db/knowledge";
import { resolveLocale } from "@/i18n/resolve-locale";
import { clampDescription, pageMetadata } from "@/lib/seo/site";

export const revalidate = 300;

const PATH = "/ocean";

const JSONLD_ITEM_CAP = 40;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  if ((await safe("ocean feed", getHomeFeed)).error) return unavailableMetadata(locale);
  const t = await getTranslations({ locale, namespace: "ocean" });

  const title = t("title");
  const description = clampDescription(t("description"));

  return pageMetadata({ locale, path: PATH, title, description });
}

export default async function OceanPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  const t = await getTranslations({ locale });
  const o = await getTranslations({ locale, namespace: "ocean" });
  const numberLocale = locale === "en" ? "en-US" : "ar-EG";

  const [feedResult, chrome] = await Promise.all([
    safe("ocean feed", getHomeFeed),
    getChromeNav(locale),
  ]);
  if (feedResult.error) return <ContentUnavailable locale={locale} />;
  const feed = feedResult.data;
  const world = await getOceanWorld(locale, feed);

  const tintOf = (id: string) =>
    OCEAN_ZONES.find((zone) => zone.id === id)?.tint ?? "86 176 214";

  const bandHeight = (cards: number, extra = 0) =>
    360 + Math.ceil(cards / 2) * 300 + extra;

  const dispatches = [
    ...world.articles,
    ...world.events,
    ...world.extinct,
    ...world.endangered,
  ];

  const stats: OceanStat[] = [
    { id: "legends", value: world.legends.length, label: o("stats.legends") },
    { id: "species", value: world.species.length, label: o("stats.species") },
    { id: "records", value: dispatches.length, label: o("stats.records") },
    { id: "worlds", value: world.doorways.length, label: o("stats.worlds") },
  ].filter((stat) => stat.value > 0);

  const present = new Set<string>(["surface"]);
  if (world.legends.length > 0) present.add("sunlight");
  if (world.species.length > 0) present.add("twilight");
  if (world.duels.length > 0 || world.events.length > 0) present.add("midnight");
  if (world.extinct.length > 0 || world.endangered.length > 0) present.add("abyss");
  if (world.articles.length > 0) present.add("ascent");

  const marks = OCEAN_ZONES.filter((zone) => present.has(zone.id)).map((zone) => ({
    id: zone.id,
    label: zoneLabel(t, zone.id),
    depth: formatDepth(t, zone.depth, numberLocale),
  }));

  const items: ListingItem[] = [
    ...world.legends.map((legend) => ({
      name: legend.title,
      path: legend.href,
      image: legend.image,
    })),
    ...world.species.map((species) => ({
      name: species.name,
      path: animalPath(locale, species.slug),
      image: species.image,
    })),
    ...dispatches.map((post) => ({
      name: post.title,
      path: postPath(locale, post.content_kind, post.slug),
      image: post.media?.public_url ?? null,
    })),
  ].slice(0, JSONLD_ITEM_CAP);

  const graph = collectionPageGraph({
    locale,
    path: PATH,
    name: `${o("title")} — ${o("eyebrow")}`,
    description: clampDescription(o("description")),
    trail: [{ name: o("title") }],
    items,
  });

  const backdrop =
    world.legends.find((legend) => legend.featured)?.backdrop ??
    world.legends[0]?.backdrop ??
    null;

  const byClade = (clade: OceanSpecies["clade"]) =>
    world.species.filter((species) => species.clade === clade);

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={graph} />

      <main className="ocean-world ocean-deep relative isolate flex-1">
        <DepthMeter marks={marks} label={o("depthMeterAria")} />

        <OceanHero backdrop={backdrop} stats={stats} locale={locale} />

        {world.legends.length > 0 && (
          <OceanZone
            id="sunlight"
            tint={tintOf("sunlight")}
            eyebrow={o("legends.eyebrow")}
            title={o("legends.title")}
            lede={o("legends.lede")}
            cta={<OceanLink href="/category/ocean" label={o("legends.cta")} locale={locale} />}
            deferPaint={false}
          >
            <ul className="ocean-rail -mx-[var(--page-gutter)] flex gap-4 overflow-x-auto px-[var(--page-gutter)] pb-4 md:-mx-[var(--page-gutter-lg)] md:gap-5 md:px-[var(--page-gutter-lg)]">
              {world.legends.map((legend) => (
                <li key={legend.id} className="flex">
                  <LegendTile item={legend} />
                </li>
              ))}
            </ul>

            {world.doorways.length > 0 && (
              <div className="mt-16">
                <h3 className="font-heading text-h3 font-black text-white">{o("worlds.title")}</h3>
                <p className="mt-2.5 max-w-xl text-body leading-body text-neutral-400">
                  {o("worlds.lede")}
                </p>
                <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {world.doorways.map((doorway) => (
                    <li key={doorway.id}>
                      <WorldDoorway world={doorway} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </OceanZone>
        )}

        {world.species.length > 0 ? (
          <OceanZone
            id="twilight"
            tint={tintOf("twilight")}
            eyebrow={o("species.eyebrow")}
            title={o("species.title")}
            lede={o("species.lede")}
            cta={<OceanLink href="/animals" label={o("species.cta")} locale={locale} />}
            intrinsicHeight={bandHeight(world.species.length, OCEAN_CLADES.length * 90)}
          >
            <div className="space-y-12">
              {OCEAN_CLADES.map((clade) => {
                const members = byClade(clade);
                if (members.length === 0) return null;

                return (
                  <section key={clade} aria-labelledby={`clade-${clade}`}>
                    <div className="mb-5 flex items-baseline gap-3">
                      <h3
                        id={`clade-${clade}`}
                        className="font-heading text-[1.3rem] font-black text-white"
                      >
                        {o(`species.clades.${clade}`)}
                      </h3>
                      <span
                        dir="ltr"
                        className="ocean-gauge rounded-full px-2.5 py-0.5 text-nano font-bold tabular-nums"
                      >
                        {members.length.toLocaleString(numberLocale)}
                      </span>
                      <span aria-hidden="true" className="ocean-rule h-px flex-1 opacity-45" />
                    </div>

                    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                      {members.map((species) => (
                        <li key={species.id} className="flex">
                          <div className="flex w-full">
                            <SpeciesCard species={species} locale={locale} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </OceanZone>
        ) : (
          <OceanZone
            id="twilight"
            tint={tintOf("twilight")}
            eyebrow={o("species.eyebrow")}
            title={o("species.title")}
          >
            <EmptyNotice>{o("species.empty")}</EmptyNotice>
          </OceanZone>
        )}

        {(world.duels.length > 0 || world.events.length > 0) && (
          <OceanZone
            id="midnight"
            tint={tintOf("midnight")}
            eyebrow={o("duels.eyebrow")}
            title={o("duels.title")}
            lede={o("duels.lede")}
            cta={
              world.duels.length > 0 ? (
                <OceanLink href="/compare" label={o("duels.cta")} locale={locale} />
              ) : undefined
            }
            intrinsicHeight={bandHeight(world.duels.length + world.events.length, 140)}
          >
            {world.duels.length > 0 && (
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {world.duels.map((duel) => (
                  <li key={duel.id} className="flex">
                    <div className="flex w-full">
                      <DuelCard duel={duel} locale={locale} />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {world.events.length > 0 && (
              <div className={world.duels.length > 0 ? "mt-16" : ""}>
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-heading text-h3 font-black text-white">
                      {o("events.title")}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-body leading-body text-neutral-400">
                      {o("events.lede")}
                    </p>
                  </div>
                  <OceanLink href="/events" label={o("events.cta")} locale={locale} />
                </div>

                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {world.events.map((post) => (
                    <li key={post.id} className="flex">
                      <div className="flex w-full">
                        <DispatchCard post={post} locale={locale} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </OceanZone>
        )}

        {(world.extinct.length > 0 || world.endangered.length > 0) && (
          <OceanZone
            id="abyss"
            tint={tintOf("abyss")}
            eyebrow={o("abyss.eyebrow")}
            title={o("abyss.title")}
            lede={o("abyss.lede")}
            intrinsicHeight={bandHeight(world.extinct.length + world.endangered.length, 120)}
          >
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
              {world.extinct.length > 0 && (
                <section aria-labelledby="abyss-extinct">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="abyss-extinct"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {o("abyss.extinctHeading")}
                    </h3>
                    <OceanLink href="/extinct" label={o("abyss.extinctCta")} locale={locale} />
                  </div>
                  <ul className="grid gap-5 sm:grid-cols-2">
                    {world.extinct.map((post) => (
                      <li key={post.id} className="flex">
                        <div className="flex w-full">
                          <DispatchCard post={post} locale={locale} tone="abyss" />
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {world.endangered.length > 0 && (
                <section aria-labelledby="abyss-endangered">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="abyss-endangered"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {o("abyss.endangeredHeading")}
                    </h3>
                    <OceanLink href="/endangered" label={o("abyss.endangeredCta")} locale={locale} />
                  </div>
                  <ul className="grid gap-5 sm:grid-cols-2">
                    {world.endangered.map((post) => (
                      <li key={post.id} className="flex">
                        <div className="flex w-full">
                          <DispatchCard post={post} locale={locale} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </OceanZone>
        )}

        {world.articles.length > 0 && (
          <OceanZone
            id="ascent"
            tint={tintOf("ascent")}
            eyebrow={o("dispatches.eyebrow")}
            title={o("dispatches.title")}
            lede={o("dispatches.lede")}
            cta={<OceanLink href="/blog" label={o("dispatches.cta")} locale={locale} />}
            intrinsicHeight={bandHeight(world.articles.length)}
          >
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {world.articles.map((post) => (
                <li key={post.id} className="flex">
                  <div className="flex w-full">
                    <DispatchCard post={post} locale={locale} />
                  </div>
                </li>
              ))}
            </ul>
          </OceanZone>
        )}

        {world.legends.length === 0 &&
          world.species.length === 0 &&
          dispatches.length === 0 && (
            <div className="page-container pb-24">
              <EmptyNotice>{o("sectionUnavailable")}</EmptyNotice>
            </div>
          )}
      </main>
    </PageShell>
  );
}
