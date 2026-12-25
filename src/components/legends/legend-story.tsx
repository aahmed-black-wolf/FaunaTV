"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CardPicture } from "@/components/common/card-picture";
import { Localized } from "@/components/common/localized";
import { SectionHeading } from "@/components/common/section-heading";
import { useTrackChapterRead } from "@/hooks/legends/use-track-activity";
import { buildStory, readingMinutes, storyLinks, type StoryChapter } from "@/lib/legends/story";
import type { LegendPageData } from "@/lib/legends/legend-page";
import { LegendSplit } from "./legend-split";
import { StoryContents } from "./story-contents";

/** Headings are taken out of the text beforehand; one that slips through must not outrank them. */
const MARKDOWN: Components = Object.fromEntries(
  ["h1", "h2", "h3", "h4", "h5", "h6"].map((tag) => [
    tag,
    function Subheading({ children }: { children?: React.ReactNode }) {
      return <h5>{children}</h5>;
    },
  ])
);

export function LegendStory({
  descText,
  chapters: rows,
}: {
  descText: string | null;
  chapters: LegendPageData["chapters"];
}) {
  const t = useTranslations("legendPage.story");
  if (!descText && rows.length === 0) return null;

  const chapters = buildStory(rows);
  const links = storyLinks(chapters);
  const minutes = readingMinutes([descText, ...rows.map((row) => row.content)]);

  return (
    <section id="story" className="border-t border-white/10 py-12 md:py-16">
      <LegendSplit
        aside={
          <>
            <SectionHeading title={t("title")} subtitle={t("readingTime", { minutes })} />
            {links.length > 0 && <StoryContents links={links} label={t("contents")} />}
          </>
        }
      >
        {descText && (
          <p className="text-xl leading-[1.9] font-medium text-pretty text-white md:text-2xl md:leading-[1.8]">
            {descText}
          </p>
        )}
        {chapters.map((chapter, index) => (
          <Chapter
            key={chapter.row.id}
            chapter={chapter}
            number={chapters.length > 1 ? index + 1 : null}
            isFirst={index === 0 && !descText}
          />
        ))}
      </LegendSplit>
    </section>
  );
}

function Chapter({
  chapter: { id, row, sections },
  number,
  isFirst,
}: {
  chapter: StoryChapter;
  number: number | null;
  isFirst: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const locale = useLocale();
  const t = useTranslations("legendPage.story");
  useTrackChapterRead(row.id, ref);

  return (
    <article ref={ref} id={id} className={isFirst ? "" : "mt-12 md:mt-16"}>
      {number !== null && (
        <p className="text-body font-bold text-accent-gold">{t("chapter", { number })}</p>
      )}
      <h3 className="mt-1 font-heading text-2xl leading-normal font-black text-balance text-white md:text-4xl md:leading-normal">
        <Localized locale={locale} en={row.title_en}>
          {row.title}
        </Localized>
      </h3>

      {row.image_url && (
        <div className="relative mt-6 aspect-video overflow-hidden rounded-2xl bg-white/[0.04]">
          <CardPicture src={row.image_url} alt={row.title} sizes="(min-width: 1024px) 800px, 100vw" />
        </div>
      )}

      {sections.map((section) => (
        <div key={section.id} id={section.id}>
          {section.title && (
            <h4 className="mt-9 font-sans text-xl leading-snug font-bold text-white md:text-2xl">
              <bdi>{section.title}</bdi>
            </h4>
          )}
          {section.body && (
            <div className="story-text mt-4">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN}>
                {section.body}
              </ReactMarkdown>
            </div>
          )}
        </div>
      ))}

      {row.quote && (
        <blockquote className="mt-8 border-s-[3px] border-accent-gold ps-5 text-xl leading-relaxed font-bold text-pretty text-white md:ps-7 md:text-2xl md:leading-relaxed">
          <Localized locale={locale} en={row.quote_en}>
            {row.quote}
          </Localized>
        </blockquote>
      )}
    </article>
  );
}
