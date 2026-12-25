import { useTranslations } from "next-intl";
import { ArchiveBand } from "./ocean-chrome";
import type { CSSProperties } from "react";
import {
  ArchiveLink,
  BandHead,
  Duel,
  EventCard,
  MemorialCard,
  Plate,
  Showcase,
  Specimen,
  StatusCard,
  StoryCard,
  Tile,
} from "./archive-cards";
import { Link } from "@/components/ui/link";
import { Eyebrow } from "@/components/common/eyebrow";
import { LuxeTitle } from "@/components/common/luxe-title";
import type { Locale } from "@/i18n/routing";
import { statusForAccount, type OceanWorld } from "@/lib/ocean/content";

export function OceanArchiveScreen({
  name,
  description,
  world,
  locale,
}: {
  name: string;
  description: string | null;
  world: OceanWorld;
  locale: Locale;
}) {
  const t = useTranslations();
  const a = useTranslations("ocean.archive");
  const numberLocale = locale === "en" ? "en-US" : "ar-EG";

  const SHOWCASE_COUNT = 5;
  const opening = world.legends.slice(0, SHOWCASE_COUNT);
  const rest = world.legends.slice(SHOWCASE_COUNT);

  const RAIL_CAP = 8;
  const featured = rest.filter((item) => item.featured).slice(0, RAIL_CAP);
  const inRail = new Set(featured.map((item) => item.id));
  const mosaic = rest.filter((item) => !inRail.has(item.id));

  const railHeight = (extra = 0) => 620 + extra;
  const wallHeight = (cards: number) => 320 + Math.ceil(cards / 2) * 300;

  return (
    <main className="oc oc-field relative isolate">
      <div aria-hidden="true" className="oc-tide pointer-events-none absolute inset-0 -z-10" />

      {opening.length > 0 ? (
        <Showcase items={opening} />
      ) : (
        <div className="h-28" />
      )}

      <div className="page-container relative -mt-4 pb-4">
        <header className="max-w-3xl">
          <Eyebrow label={a("eyebrow")} size="lg" />
          <h1 className="mt-5 font-heading text-[clamp(2.2rem,1.5rem+2.8vw,3.6rem)] leading-[1.1] font-black tracking-[-0.02em]">
            <LuxeTitle title={name} />
          </h1>
          <p className="mt-4 text-lede leading-body text-neutral-300/75">
            {description ?? a("lede")}
          </p>
        </header>
      </div>

      {featured.length > 0 && (
        <ArchiveBand
          className="pt-14 md:pt-20"
          deferPaint={false}
        >
          <div className="page-container">
            <BandHead
              eyebrow={a("railEyebrow")}
              title={a("featuredTitle")}
              lede={a("featuredLede")}
              count={featured.length}
              locale={locale}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {featured.map((item, index) => (
                <li
                  key={item.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Plate item={item} index={index} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {mosaic.length > 0 && (
        <ArchiveBand className="pt-10 md:pt-16" intrinsicHeight={wallHeight(mosaic.length)}>
          <div className="page-container">
            <BandHead
              eyebrow={a("allEyebrow")}
              title={a("allTitle")}
              lede={a("allLede")}
              count={world.legends.length}
              locale={locale}
            />

            <div className="oc-mosaic">
              {mosaic.map((item, index) => (
                <Tile
                  key={item.id}
                  item={item}
                  index={featured.length + index + 1}
                  staggerIndex={index}
                />
              ))}
            </div>
          </div>
        </ArchiveBand>
      )}

      {world.species.length > 0 && (
        <ArchiveBand className="pt-16 md:pt-24" intrinsicHeight={railHeight(-160)}>
          <div className="page-container">
            <BandHead
              eyebrow={a("speciesEyebrow")}
              title={a("speciesTitle")}
              lede={a("speciesLede")}
              count={world.species.length}
              cta={{ href: "/animals", label: t("ocean.species.cta") }}
              locale={locale}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-6 overflow-x-auto px-[var(--page-gutter)] pt-2 pb-8 md:gap-8 md:px-[var(--page-gutter-lg)]">
              {world.species.map((species, index) => (
                <li
                  key={species.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Specimen species={species} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {world.duels.length > 0 && (
        <ArchiveBand className="pt-12 md:pt-20" intrinsicHeight={railHeight(-80)}>
          <div className="page-container">
            <BandHead
              eyebrow={a("duelsEyebrow")}
              title={a("duelsTitle")}
              lede={a("duelsLede")}
              count={world.duels.length}
              cta={{ href: "/compare", label: t("ocean.duels.cta") }}
              locale={locale}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {world.duels.map((duel, index) => (
                <li
                  key={duel.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Duel duel={duel} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {world.events.length > 0 && (
        <ArchiveBand className="pt-12 md:pt-20" intrinsicHeight={railHeight(-80)}>
          <div className="page-container">
            <BandHead
              eyebrow={a("eventsEyebrow")}
              title={a("eventsTitle")}
              lede={a("eventsLede")}
              count={world.events.length}
              cta={{ href: "/events", label: t("ocean.events.cta") }}
              locale={locale}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {world.events.map((post, index) => (
                <li
                  key={post.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <EventCard post={post} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {(world.extinct.length > 0 || world.endangered.length > 0) && (
        <ArchiveBand
          className="relative pt-12 md:pt-20"
          intrinsicHeight={wallHeight(world.extinct.length + world.endangered.length)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_50%,rgba(2,6,10,0.92)_0%,rgba(2,6,10,0.55)_55%,transparent_88%)]"
          />

          <div className="page-container">
            <BandHead
              eyebrow={a("abyssEyebrow")}
              title={a("abyssTitle")}
              lede={a("abyssLede")}
              locale={locale}
            />

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
              {world.extinct.length > 0 && (
                <section aria-labelledby="oc-extinct">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="oc-extinct"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {t("ocean.abyss.extinctHeading")}
                    </h3>
                    <ArchiveLink
                      href="/extinct"
                      label={t("ocean.abyss.extinctCta")}
                      locale={locale}
                    />
                  </div>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {world.extinct.map((post, index) => (
                      <li
                        key={post.id}
                        className="oc-stagger flex"
                        style={{ "--i": index } as CSSProperties}
                      >
                        <MemorialCard post={post} locale={locale} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {world.endangered.length > 0 && (
                <section aria-labelledby="oc-endangered">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="oc-endangered"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {t("ocean.abyss.endangeredHeading")}
                    </h3>
                    <ArchiveLink
                      href="/endangered"
                      label={t("ocean.abyss.endangeredCta")}
                      locale={locale}
                    />
                  </div>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {world.endangered.map((post, index) => (
                      <li
                        key={post.id}
                        className="oc-stagger flex"
                        style={{ "--i": index } as CSSProperties}
                      >
                        <StatusCard
                          post={post}
                          status={statusForAccount(post.title, world.species)}
                          locale={locale}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </ArchiveBand>
      )}

      {world.articles.length > 0 && (
        <ArchiveBand className="pt-12 md:pt-20" intrinsicHeight={railHeight(-80)}>
          <div className="page-container">
            <BandHead
              eyebrow={a("readingEyebrow")}
              title={a("readingTitle")}
              lede={a("readingLede")}
              count={world.articles.length}
              cta={{ href: "/blog", label: t("ocean.dispatches.cta") }}
              locale={locale}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {world.articles.map((post, index) => (
                <li
                  key={post.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <StoryCard post={post} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {world.doorways.length > 0 && (
        <ArchiveBand className="pt-12 pb-24 md:pt-20 md:pb-32" intrinsicHeight={520}>
          <div className="page-container">
            <BandHead
              eyebrow={a("worldsEyebrow")}
              title={a("worldsTitle")}
              count={world.doorways.length}
              locale={locale}
            />

            <ul className="flex flex-wrap gap-3">
              {world.doorways.map((doorway) => (
                <li key={doorway.id}>
                  <Link
                    href={`/world/${encodeURIComponent(doorway.id)}`}
                    className="oc-chip inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-caption font-bold transition-colors duration-500 ease-cine hover:border-[rgb(var(--accent-gold-rgb)/0.75)] hover:bg-[rgb(var(--accent-gold-rgb)/0.16)]"
                  >
                    {doorway.title}
                    <span dir="ltr" className="text-nano tabular-nums opacity-70">
                      {doorway.legendCount.toLocaleString(numberLocale)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {world.legends.length === 0 && (
        <div className="page-container pb-28">
          <div className="oc-frame rounded-[28px] px-6 py-20 text-center">
            <p className="font-heading text-lg font-black text-white">
              {t("categoryPage.emptyTitle")}
            </p>
            <p className="mx-auto mt-3 max-w-md text-caption leading-relaxed text-neutral-400">
              {t("categoryPage.emptyBody")}
            </p>
            <Link
              href="/"
              className="btn-ghost-luxe mt-7 inline-flex rounded-full px-6 py-2.5 text-caption font-bold transition-colors duration-300"
            >
              {t("categoryPage.backToHome")}
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
