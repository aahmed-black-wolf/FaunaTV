"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/images/image-source";
import { Link } from "@/components/ui/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PosterCard } from "@/components/common/poster-card";
import { Eyebrow } from "@/components/common/eyebrow";
import { LuxeTitle } from "@/components/common/luxe-title";
import { SectionHeading } from "@/components/common/section-heading";
import { AdSlot } from "@/components/ads/ad-slot";
import { LinkButton } from "@/components/ui/button";
import { ChevronIcon } from "@/components/ui/icon";
import type { RawFeed } from "@/lib/catalog/build-feed";
import { useFeedView } from "@/hooks/catalog/use-feed-view";
import { useGridReveal, useReveal } from "@/hooks/common/use-reveal";
import { getWorldPresentationStats, getWorldTheme } from "@/lib/catalog/world-theme";
import { useChromeNav } from "@/hooks/layout/use-chrome-nav";
import type { ChromeNav } from "@/lib/layout/chrome";

const SUMMARY_MAX = 320;

function summarize(text: string | null | undefined): string | null {
  if (!text) return null;
  const plain = text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_`~]|^-{3,}$/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= SUMMARY_MAX) return plain || null;
  const cut = plain.slice(0, SUMMARY_MAX);
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("۔ "), cut.lastIndexOf("؟ "), cut.lastIndexOf("! "));
  if (sentenceEnd > SUMMARY_MAX / 2) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function NotFoundScreen({ chrome }: { chrome: ChromeNav }) {
  const t = useTranslations();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Header chrome={chrome} />
      <h1 className="font-heading text-3xl font-black text-foreground">{t("worldPage.notFoundTitle")}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
        {t("worldPage.notFoundMessage")}
      </p>
      <LinkButton href="/" variant="ghost" size="sm" className="mt-8">
        {t("common.backHome")}
      </LinkButton>
    </div>
  );
}

export function WorldScreen({
  id,
  feed: rawFeed,
}: {
  id: string;
  feed: RawFeed;
}) {
  const { legends, feed } = useFeedView(rawFeed);
  const chrome = useChromeNav(feed, legends);
  const t = useTranslations();

  const heroRef = useReveal<HTMLElement>();
  const introRef = useReveal<HTMLDivElement>();
  const gridSectionRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed: gridRevealed } = useGridReveal<HTMLDivElement>();

  const decodedId = decodeURIComponent(id);
  const world = feed.worldGroups.find((group) => group.id === decodedId);
  if (!world) return <NotFoundScreen chrome={chrome} />;

  const heroImage = world.items[0]?.backdrop ?? world.items[0]?.image ?? null;
  const theme = getWorldTheme(world.id);
  const tintStyle = { "--world-tint": theme.tint } as CSSProperties;
  const stats = getWorldPresentationStats(world.id, world.items.length, t);

  const summaryById = new Map(legends.map((row) => [row.id, row.desc_text]));
  const guide = world.items.flatMap((item) => {
    const summary = summarize(summaryById.get(item.id));
    return summary
      ? [{ id: item.id, title: item.title, kicker: item.kicker, href: item.href, summary }]
      : [];
  });

  return (
    <div className="relative min-h-screen">
      <Header chrome={chrome} />

      <main>
        <section ref={heroRef} className="reveal relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          {heroImage && (
            <Image
              src={heroImage}
              unoptimized={needsUnoptimized(heroImage)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="scale-105 object-cover opacity-75 blur-[2px]"
            />
          )}
          <div className="world-atmosphere absolute inset-0" style={tintStyle} />
        </div>

        <div
          aria-hidden="true"
          style={tintStyle}
          className="world-glow pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full"
        />

        <div className="page-container relative z-10 flex min-h-[58vh] flex-col justify-end pt-32 pb-16 md:pb-20 lg:min-h-[64vh]">
          <nav
            aria-label={t("breadcrumbs.nav")}
            className="glass-luxe mb-7 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-caption font-medium"
          >
            <Link
              href="/"
              className="text-neutral-300/90 transition-colors duration-300 hover:text-accent-gold"
            >
              {t("common.home")}
            </Link>
            <ChevronIcon direction="left" className="h-3 w-3 shrink-0 text-neutral-500" />
            <span className="font-bold text-white">{world.title}</span>
          </nav>

          <Eyebrow label={t("worldPage.eyebrow")} className="mb-5" />

          <h1 className="text-[clamp(2.5rem,1.1rem+5vw,6.5rem)] leading-[1.05] font-heading font-black tracking-[-0.02em]">
            <LuxeTitle title={world.title} />
          </h1>

          <p className="mt-5 max-w-xl text-lede leading-body text-neutral-300/90">
            {t("worldPage.description")}
          </p>

          <div className="glass-luxe mt-9 flex w-fit flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl px-7 py-4">
            {stats.map((stat, i) => (
              <div key={stat.id} className="flex items-center gap-8">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden h-8 w-px bg-white/12 sm:block" />
                )}
                <div>
                  <div
                    dir="ltr"
                    className="text-luxe font-heading text-3xl leading-none font-black"
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-micro font-semibold tracking-[0.12em] text-neutral-400">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pt-16 pb-2 md:pt-20">
        <div ref={introRef} className="reveal page-container">
          <SectionHeading
            eyebrow={t("worldPage.introEyebrow")}
            title={t("worldPage.introTitle")}
            subtitle={t("worldPage.introSubtitle")}
          />
        </div>
      </section>

      <section ref={gridSectionRef} className="reveal relative py-10 md:py-14">
        <div className="page-container">
          <div
            ref={gridRef}
            className="flex flex-wrap justify-center gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16 lg:justify-start lg:gap-x-10"
          >
            {world.items.map((item, index) => (
              <div
                key={item.id}
                className={`reveal-stagger ${gridRevealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(index, 12) } as CSSProperties}
              >
                <PosterCard item={item} variant="feature" />
              </div>
            ))}
          </div>
        </div>
      </section>

        <AdSlot slot="inContent" />

        {guide.length > 0 && (
          <section className="relative pb-16 md:pb-24">
            <div className="page-container">
              <SectionHeading
                eyebrow={t("worldPage.storiesEyebrow")}
                title={t("worldPage.storiesTitle")}
                subtitle={t("worldPage.storiesSubtitle")}
              />
              <ol className="mt-10 grid gap-6 md:grid-cols-2">
                {guide.map((entry) => (
                  <li key={entry.id}>
                    <article className="glass-luxe h-full rounded-2xl p-6 md:p-7">
                      <h3 className="font-heading text-h4 font-bold leading-heading text-white">
                        <Link href={entry.href} className="transition-colors duration-300 hover:text-accent-gold">
                          {entry.title}
                        </Link>
                      </h3>
                      {entry.kicker && (
                        <p className="mt-1.5 text-caption font-semibold text-accent-gold/80">{entry.kicker}</p>
                      )}
                      <p className="mt-3 text-body leading-body text-neutral-300">{entry.summary}</p>
                      <Link
                        href={entry.href}
                        className="mt-4 inline-block text-caption font-semibold text-accent-gold hover:underline"
                      >
                        {t("worldPage.readStory")}
                        <span className="sr-only"> — {entry.title}</span>
                      </Link>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
      </main>

      <Footer chrome={chrome} />
    </div>
  );
}
