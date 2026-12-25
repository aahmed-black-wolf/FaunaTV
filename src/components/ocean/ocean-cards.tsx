import { useTranslations } from "next-intl";
import { SkeletonImage } from "@/components/common/skeleton-image";
import { Link } from "@/components/ui/link";
import { ArrowIcon } from "@/components/ui/icon";
import { needsUnoptimized } from "@/lib/images/image-source";
import type { Locale } from "@/i18n/routing";
import type { ShelfCardData } from "@/lib/catalog/card-projection";
import type { OceanDuel, OceanSpecies } from "@/lib/db/ocean";
import type { OceanWorldDoorway } from "@/lib/ocean/content";
import { postPath } from "@/lib/articles/sections";
import { type PostSummary } from "@/lib/db/articles";
import { animalPath, comparePath } from "@/lib/db/knowledge";

export function OceanLink({
  href,
  label,
  locale,
}: {
  href: string;
  label: string;
  locale: Locale;
}) {
  const rtl = locale !== "en";

  return (
    <Link
      href={href}
      className="group/cta inline-flex items-center gap-2.5 rounded-full border border-[rgb(var(--ocean-tint)/0.3)] bg-[rgb(var(--ocean-tint)/0.08)] px-5 py-2.5 text-caption font-bold text-[rgb(var(--ocean-glow))] outline-none transition-colors duration-500 ease-cine hover:border-[rgb(var(--ocean-glow)/0.6)] hover:bg-[rgb(var(--ocean-tint)/0.16)] focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.7)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      {label}
      <ArrowIcon
        direction={rtl ? "left" : "right"}
        className={`h-3.5 w-3.5 transition-transform duration-500 ease-cine ${
          rtl ? "group-hover/cta:-translate-x-1" : "group-hover/cta:translate-x-1"
        }`}
      />
    </Link>
  );
}

export function LegendTile({ item }: { item: ShelfCardData }) {
  return (
    <Link
      href={item.href}
      className="ocean-card group/tile relative block w-[68vw] max-w-[300px] shrink-0 overflow-hidden rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-[248px] lg:w-[268px] hover:-translate-y-1.5"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-[19px]">
        {item.image ? (
          <SkeletonImage
            src={item.image}
            unoptimized={needsUnoptimized(item.image)}
            alt={item.title}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 268px, (min-width: 640px) 248px, 68vw"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/tile:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.2)] to-transparent"
          />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(2,10,16)] via-[rgb(2,10,16)]/35 via-45% to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-4">
          {item.kicker && (
            <p className="mb-1.5 truncate text-nano font-bold tracking-[0.2em] text-[rgb(var(--ocean-glow))] uppercase">
              {item.kicker}
            </p>
          )}
          <h3 className="font-heading text-[1.15rem] leading-[1.25] font-black text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.9)]">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="mt-1.5 line-clamp-2 text-caption leading-snug text-neutral-300/75">
              {item.subtitle}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

export function WorldDoorway({ world }: { world: OceanWorldDoorway }) {
  const t = useTranslations("ocean");

  return (
    <Link
      href={`/world/${encodeURIComponent(world.id)}`}
      className="ocean-card group/door relative block overflow-hidden rounded-[22px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-offset-4 focus-visible:ring-offset-background hover:-translate-y-1.5"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[21px] sm:aspect-[16/9]">
        {world.cover ? (
          <SkeletonImage
            src={world.cover}
            unoptimized={needsUnoptimized(world.cover)}
            alt=""
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover opacity-75 transition-[transform,opacity] duration-[1400ms] ease-cine group-hover/door:scale-[1.05] group-hover/door:opacity-95"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.22)] to-transparent"
          />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(2,10,16)] via-[rgb(2,10,16)]/45 to-[rgb(2,10,16)]/10"
        />

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-heading text-[1.35rem] leading-tight font-black text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.9)]">
            {world.title}
          </h3>
          <p className="mt-1.5 text-caption font-semibold text-[rgb(var(--ocean-glow))]">
            <span dir="ltr">{world.legendCount}</span> {t("worlds.countSuffix")}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function SpeciesCard({ species, locale }: { species: OceanSpecies; locale: Locale }) {
  const t = useTranslations("ocean");
  const href = animalPath(locale, species.slug);

  return (
    <article className="ocean-card group/sp relative flex flex-col overflow-hidden rounded-[18px] hover:-translate-y-1">
      <Link
        href={href}
        aria-label={species.name}
        className="relative block aspect-[4/3] overflow-hidden rounded-t-[17px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-inset"
      >
        {species.image ? (
          <SkeletonImage
            src={species.image}
            unoptimized={needsUnoptimized(species.image)}
            alt={species.imageAlt ?? species.name}
            fill
            loading="lazy"
            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, (min-width: 480px) 45vw, 88vw"
            className="object-cover transition-transform duration-[1200ms] ease-cine group-hover/sp:scale-[1.07]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.18)] to-transparent"
          />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"
        />

        {species.status && (
          <span
            className="ocean-gauge absolute end-2.5 top-2.5 rounded-full px-2.5 py-1 text-nano font-black tracking-[0.1em]"
            title={t("species.statusAria")}
          >
            <span dir="ltr">{species.status}</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-heading text-[1.05rem] leading-tight font-bold text-white transition-colors duration-300 group-hover/sp:text-[rgb(var(--ocean-glow))]">
          <Link href={href}>{species.name}</Link>
        </h3>
        {species.scientificName && (
          <p dir="ltr" className="truncate text-nano italic text-neutral-500 rtl:text-right">
            {species.scientificName}
          </p>
        )}
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">
          {species.summary}
        </p>
      </div>
    </article>
  );
}

export function DuelCard({ duel, locale }: { duel: OceanDuel; locale: Locale }) {
  const t = useTranslations("ocean");
  const href = comparePath(locale, duel.slug);

  return (
    <article className="ocean-card group/duel relative flex flex-col overflow-hidden rounded-[18px] hover:-translate-y-1">
      <Link
        href={href}
        aria-label={duel.title}
        className="relative block aspect-[16/9] overflow-hidden rounded-t-[17px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-inset"
      >
        <span aria-hidden="true" className="absolute inset-0 grid grid-cols-2">
          {[duel.left, duel.right].map((side, index) => (
            <span key={index} className="relative block overflow-hidden">
              {side?.image ? (
                <SkeletonImage
                  src={side.image}
                  unoptimized={needsUnoptimized(side.image)}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 45vw"
                  className="object-cover transition-transform duration-[1200ms] ease-cine group-hover/duel:scale-[1.07]"
                />
              ) : (
                <span className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.16)] to-transparent" />
              )}
            </span>
          ))}
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[rgb(var(--ocean-glow)/0.55)] shadow-[0_0_14px_2px_rgb(var(--ocean-glow)/0.4)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25"
        />

        {duel.left && duel.right && (
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-nano font-bold text-white/90">
            <span className="truncate [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
              {duel.left.name}
            </span>
            <span className="ocean-gauge shrink-0 rounded-full px-2 py-0.5 tracking-[0.1em] uppercase">
              {t("duels.versus")}
            </span>
            <span className="truncate text-end [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
              {duel.right.name}
            </span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-heading text-[1.05rem] leading-tight font-bold text-white transition-colors duration-300 group-hover/duel:text-[rgb(var(--ocean-glow))]">
          <Link href={href}>{duel.title}</Link>
        </h3>
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">{duel.summary}</p>
      </div>
    </article>
  );
}

export function DispatchCard({
  post,
  locale,
  tone = "default",
}: {
  post: PostSummary;
  locale: Locale;
  tone?: "default" | "abyss";
}) {
  const t = useTranslations("ocean");
  const href = postPath(locale, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  return (
    <article
      className={`ocean-card group/post relative flex flex-col overflow-hidden rounded-[18px] hover:-translate-y-1 ${
        tone === "abyss" ? "bg-black/40" : ""
      }`}
    >
      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-[16/9] overflow-hidden rounded-t-[17px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-inset"
      >
        {image ? (
          <SkeletonImage
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 88vw"
            className={`object-cover transition-transform duration-[1200ms] ease-cine group-hover/post:scale-[1.06] ${
              tone === "abyss" ? "opacity-60 saturate-[0.55]" : ""
            }`}
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.16)] to-transparent"
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
        />

        {post.event_location && (
          <span className="ocean-gauge absolute start-2.5 top-2.5 max-w-[75%] truncate rounded-full px-2.5 py-1 text-nano font-bold">
            {post.event_location}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-heading text-[1.05rem] leading-snug font-bold text-white transition-colors duration-300 group-hover/post:text-[rgb(var(--ocean-glow))]">
          <Link href={href}>{post.title}</Link>
        </h3>
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">{post.excerpt}</p>

        {tone === "default" && post.reading_minutes !== null && (
          <p className="mt-auto pt-1 text-nano font-semibold tracking-[0.1em] text-neutral-500">
            {t("readingMinutes", { n: post.reading_minutes })}
          </p>
        )}
      </div>
    </article>
  );
}
