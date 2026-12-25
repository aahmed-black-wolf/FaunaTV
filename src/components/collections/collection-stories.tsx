import { CardPicture } from "@/components/common/card-picture";
import { Link } from "@/components/ui/link";
import type { Locale } from "@/i18n/routing";
import { translatorFor } from "@/i18n/translator";
import type { CollectionStory } from "@/lib/collections/collection";
import { wideCards } from "@/lib/collections/grid";

const CARD =
  "group block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background";
const TITLE =
  "font-sans leading-snug font-bold text-white transition-colors duration-300 group-hover:text-accent-gold-bright";

/** Pictured in full before the page turns to compact rows, so a long list stays quick to scan. */
const GRID_MAX = 12;

/** Every story once: the first at full width, then a grid whose rows are always full, then a list. */
export function CollectionStories({
  stories,
  locale,
}: {
  stories: CollectionStory[];
  locale: Locale;
}) {
  const t = translatorFor(locale);
  const [lead, ...rest] = stories;
  const cards = rest.slice(0, GRID_MAX);
  const more = rest.slice(GRID_MAX);
  const wide = new Set(wideCards(cards.length));

  return (
    <>
      <LeadStory story={lead} readLabel={t("collection.readStory")} />
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:mt-5 md:gap-5 lg:grid-cols-3">
        {cards.map((story, index) => {
          const isWide = wide.has(index);
          return (
            <li key={story.id} className={isWide ? "lg:col-span-2" : ""}>
              <StoryCard story={story} isWide={isWide} />
            </li>
          );
        })}
      </ul>
      {more.length > 0 && (
        <>
          <h3 className="mt-10 mb-4 text-xl font-bold text-white md:mt-14">{t("collection.moreTitle")}</h3>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((story) => (
              <li key={story.id} className="border-t border-white/10">
                <StoryRow story={story} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function LeadStory({ story, readLabel }: { story: CollectionStory; readLabel: string }) {
  return (
    <Link href={story.href} data-card className={CARD}>
      <article className="card-frame grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="relative aspect-video overflow-hidden">
          <CardPicture src={story.image} alt={story.title} sizes="(min-width: 1024px) 830px, 100vw" />
        </div>
        <div className="flex flex-col justify-center p-5 md:p-8">
          <h3 className={`text-2xl md:text-4xl md:leading-snug ${TITLE}`}>
            <bdi>{story.title}</bdi>
          </h3>
          <p className="mt-3 text-body leading-body text-neutral-200 md:text-lede">{story.summary}</p>
          <span className="mt-5 text-body font-bold text-accent-gold underline-offset-4 group-hover:underline">
            {readLabel}
          </span>
        </div>
      </article>
    </Link>
  );
}

function StoryCard({ story, isWide }: { story: CollectionStory; isWide: boolean }) {
  return (
    <Link href={story.href} data-card className={CARD}>
      <article className={`card-frame h-full ${isWide ? "lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]" : ""}`}>
        <div className={`relative aspect-video overflow-hidden ${isWide ? "lg:aspect-auto lg:h-full" : ""}`}>
          <CardPicture
            src={story.image}
            alt={story.title}
            sizes={`(min-width: 1024px) ${isWide ? 580 : 440}px, (min-width: 640px) 50vw, 100vw`}
          />
        </div>
        <div className={`p-4 md:p-5 ${isWide ? "lg:flex lg:flex-col lg:justify-center lg:p-6" : ""}`}>
          <h3 className={`${isWide ? "text-lg lg:text-2xl" : "text-lg"} ${TITLE}`}>
            <bdi>{story.title}</bdi>
          </h3>
          <p
            className={`mt-2 line-clamp-3 text-body leading-relaxed text-neutral-300 ${
              isWide ? "lg:line-clamp-5" : ""
            }`}
          >
            {story.summary}
          </p>
        </div>
      </article>
    </Link>
  );
}

function StoryRow({ story }: { story: CollectionStory }) {
  return (
    <Link href={story.href} className={`${CARD} py-3`}>
      <article className="flex items-center gap-4">
        <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-lg">
          <CardPicture src={story.image} alt="" sizes="128px" />
        </div>
        <div className="min-w-0">
          <h4 className={`line-clamp-2 text-body ${TITLE}`}>
            <bdi>{story.title}</bdi>
          </h4>
          <p className="mt-1 line-clamp-1 text-caption text-neutral-400">{story.summary}</p>
        </div>
      </article>
    </Link>
  );
}
