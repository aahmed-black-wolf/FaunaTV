import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import Image from "next/image";
import { SkeletonImage } from "@/components/common/skeleton-image";
import { Link } from "@/components/ui/link";
import { Eyebrow } from "@/components/common/eyebrow";
import { ArrowIcon } from "@/components/ui/icon";
import { needsUnoptimized } from "@/lib/images/image-source";
import type { Locale } from "@/i18n/routing";
import type { ShelfCardData } from "@/lib/catalog/card-projection";
import type { OceanDuel, OceanSpecies } from "@/lib/db/ocean";
import { postPath } from "@/lib/articles/sections";
import { type PostSummary } from "@/lib/db/articles";
import { animalPath, comparePath } from "@/lib/db/knowledge";

function ordinal(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function BandHead({
  eyebrow,
  title,
  lede,
  count,
  cta,
  locale,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  count?: number;
  cta?: { href: string; label: string };
  locale: Locale;
}) {
  const rtl = locale !== "en";
  const numberLocale = locale === "en" ? "en-US" : "ar-EG";

  return (
    <div className="mb-8 md:mb-11">
      <div className="flex items-center gap-4">
        <Eyebrow label={eyebrow} size="lg" />
        <span
          aria-hidden="true"
          className={`h-px flex-1 ${rtl ? "oc-rule-rtl" : "oc-rule"}`}
        />
        {count !== undefined && count > 0 && (
          <span
            dir="ltr"
            className="oc-chip shrink-0 rounded-full px-3 py-1 text-nano font-black tabular-nums"
          >
            {count.toLocaleString(numberLocale)}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-[clamp(1.9rem,1.25rem+2.2vw,3.1rem)] leading-[1.12] font-black tracking-[-0.02em] text-white">
            {title}
          </h2>
          {lede && (
            <p className="mt-3.5 text-lede leading-body text-neutral-300/70">{lede}</p>
          )}
        </div>
        {cta && <ArchiveLink href={cta.href} label={cta.label} locale={locale} />}
      </div>
    </div>
  );
}

export function ArchiveLink({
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
      className="group/cta inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[rgb(var(--accent-gold-rgb)/0.3)] bg-[rgb(var(--accent-gold-rgb)/0.06)] px-5 py-2.5 text-caption font-bold text-accent-gold-bright outline-none transition-colors duration-500 ease-cine hover:border-[rgb(var(--accent-gold-rgb)/0.7)] hover:bg-[rgb(var(--accent-gold-rgb)/0.14)] focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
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

export function Showcase({
  items,
}: {
  items: ShelfCardData[];
}) {
  const t = useTranslations("ocean");
  const [lead, ...rest] = items;
  if (!lead) return null;

  const AREAS = ["oc-sec-b", "oc-sec-c", "oc-sec-d", "oc-sec-e"] as const;

  return (
    <section className="relative isolate overflow-hidden pt-24 pb-10 md:pt-28 md:pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(85%_60%_at_50%_-10%,rgba(122,208,235,0.16)_0%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="ocean-caustics pointer-events-none absolute inset-0 -z-20 opacity-40"
      />

      <div className="page-container relative">
        <div className="mb-7 flex flex-wrap items-center gap-4 md:mb-9">
          <Eyebrow label={t("archive.featuredEyebrow")} size="lg" />
          <span aria-hidden="true" className="oc-rule h-px flex-1 rtl:hidden" />
          <span aria-hidden="true" className="oc-rule-rtl hidden h-px flex-1 rtl:block" />
        </div>

        <div className="oc-showcase md:h-[clamp(26rem,64svh,42rem)]">
          <ShowcasePanel
            item={lead}
            area="oc-lead"
            size="lead"
            priority
          />

          {rest.slice(0, 4).map((item, index) => (
            <ShowcasePanel
              key={item.id}
              item={item}
              area={AREAS[index]}
              size="secondary"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcasePanel({
  item,
  area,
  size,
  priority = false,
}: {
  item: ShelfCardData;
  area: string;
  size: "lead" | "secondary";
  priority?: boolean;
}) {
  const t = useTranslations("ocean");
  const isLead = size === "lead";
  const image = isLead ? item.backdrop || item.image : item.image;

  return (
    <Link
      href={item.href}
      className={`oc-frame group/panel relative block overflow-hidden rounded-[24px] p-1.5 outline-none hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${area} ${
        isLead ? "aspect-[4/5] sm:aspect-[16/11] md:aspect-auto md:h-full" : "aspect-[4/5] md:aspect-auto md:h-full"
      }`}
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <span className="relative block h-full w-full overflow-hidden rounded-[19px] bg-white/[0.02]">
        {image ? (
          <SkeletonImage
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={item.title}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            quality={priority ? 75 : undefined}
            sizes={
              isLead
                ? "(min-width: 80rem) 58vw, (min-width: 48rem) 62vw, 100vw"
                : "(min-width: 80rem) 20vw, (min-width: 48rem) 30vw, 48vw"
            }
            className="object-cover transition-transform duration-[1800ms] ease-cine group-hover/panel:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.18)] to-transparent"
          />
        )}

        <span className="oc-plate pointer-events-none absolute inset-x-0 bottom-0 block p-4 pt-20 md:p-5 md:pt-24">
          {item.kicker && (
            <span
              className={`mb-2 block truncate font-bold tracking-[0.18em] text-[rgb(var(--oc-cyan))] uppercase ${
                isLead ? "text-nano md:text-micro" : "text-nano"
              }`}
            >
              {item.kicker}
            </span>
          )}

          <span
            className={`block font-heading font-black text-white [text-shadow:0_2px_22px_rgba(0,0,0,0.95)] ${
              isLead
                ? "text-[clamp(1.35rem,0.9rem+1.9vw,2.6rem)] leading-[1.1]"
                : "line-clamp-2 text-[0.98rem] leading-[1.24] md:text-[1.08rem]"
            }`}
          >
            {item.title}
          </span>

          {isLead && item.subtitle && (
            <span className="mt-3 hidden max-w-xl text-caption leading-relaxed text-neutral-300/80 sm:line-clamp-2 sm:block">
              {item.subtitle}
            </span>
          )}

          {isLead && (
            <span className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[rgb(var(--accent-gold-rgb)/0.45)] bg-[rgb(var(--accent-gold-rgb)/0.12)] px-5 py-2 text-nano font-black tracking-[0.14em] text-accent-gold-bright uppercase transition-colors duration-500 ease-cine group-hover/panel:border-[rgb(var(--accent-gold-rgb)/0.85)] group-hover/panel:bg-[rgb(var(--accent-gold-rgb)/0.2)]">
              {t("archive.openStage")}
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}

export function Plate({
  item,
  index,
}: {
  item: ShelfCardData;
  index: number;
}) {
  const t = useTranslations("ocean");

  return (
    <Link
      href={item.href}
      className="oc-frame group/plate relative block w-[var(--oc-card)] shrink-0 overflow-hidden rounded-[26px] p-1.5 outline-none hover:-translate-y-2 focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <span className="relative block aspect-[2/3] overflow-hidden rounded-[21px] bg-white/[0.02]">
        {item.image ? (
          <SkeletonImage
            src={item.image}
            unoptimized={needsUnoptimized(item.image)}
            alt={item.title}
            fill
            loading="lazy"
            sizes="(min-width: 96rem) 344px, (min-width: 64rem) 316px, (min-width: 40rem) 286px, 78vw"
            className="object-cover transition-transform duration-[1600ms] ease-cine group-hover/plate:scale-[1.07]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.16)] to-transparent"
          />
        )}

        <span className="oc-plate pointer-events-none absolute inset-x-0 bottom-0 block p-5 pt-16">
          <span className="mb-2.5 flex items-center gap-2.5">
            <span dir="ltr" className="oc-num font-heading text-[1.6rem] leading-none font-black">
              {ordinal(index)}
            </span>
            {item.kicker && (
              <span className="truncate text-nano font-bold tracking-[0.18em] text-[rgb(var(--oc-cyan))] uppercase">
                {item.kicker}
              </span>
            )}
          </span>

          <span className="block font-heading text-[1.3rem] leading-[1.22] font-black text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.95)]">
            {item.title}
          </span>

          {item.subtitle && (
            <span className="mt-2 line-clamp-2 block text-caption leading-snug text-neutral-300/70">
              {item.subtitle}
            </span>
          )}

          <span className="mt-4 flex items-center gap-2 text-nano font-black tracking-[0.14em] text-accent-gold uppercase opacity-0 transition-opacity duration-500 ease-cine group-hover/plate:opacity-100">
            {t("archive.open")}
          </span>
        </span>
      </span>
    </Link>
  );
}

export function Tile({
  item,
  index,
  staggerIndex = 0,
}: {
  item: ShelfCardData;
  index: number;
  staggerIndex?: number;
}) {
  return (
    <Link
      href={item.href}
      style={{ "--i": staggerIndex } as CSSProperties}
      className="oc-stagger oc-frame group/tile relative flex overflow-hidden rounded-[22px] p-1.5 outline-none hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <span className="relative block min-w-0 flex-1 overflow-hidden rounded-[17px] bg-white/[0.02]">
        {item.image ? (
          <SkeletonImage
            src={item.image}
            unoptimized={needsUnoptimized(item.image)}
            alt={item.title}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 50vw"
            className="object-cover transition-transform duration-[1600ms] ease-cine group-hover/tile:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent"
          />
        )}

        <span className="oc-plate pointer-events-none absolute inset-x-0 bottom-0 block p-4 pt-14">
          <span dir="ltr" className="oc-num mb-1.5 block font-heading text-[1.1rem] leading-none font-black">
            {ordinal(index)}
          </span>
          <span className="line-clamp-2 block font-heading text-[1.05rem] leading-[1.25] font-black text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.95)]">
            {item.title}
          </span>
        </span>
      </span>
    </Link>
  );
}

export function Specimen({ species, locale }: { species: OceanSpecies; locale: Locale }) {
  const href = animalPath(locale, species.slug);

  return (
    <Link
      href={href}
      aria-label={species.name}
      className="group/spec flex w-[136px] shrink-0 flex-col items-center text-center outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-[156px] lg:w-[172px]"
    >
      <span className="oc-aperture relative block aspect-square w-full overflow-hidden">
        {species.image ? (
          <SkeletonImage
            placeholderClassName="rounded-full"
            src={species.image}
            unoptimized={needsUnoptimized(species.image)}
            alt=""
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 172px, (min-width: 640px) 156px, 136px"
            className="rounded-full object-cover transition-transform duration-[1400ms] ease-cine group-hover/spec:scale-[1.1]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.2)] to-transparent"
          />
        )}

        {species.status && (
          <span
            dir="ltr"
            className="oc-chip-cool absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5 text-nano font-black"
          >
            {species.status}
          </span>
        )}
      </span>

      <span className="mt-3.5 block font-heading text-[0.95rem] leading-tight font-bold text-white transition-colors duration-500 group-hover/spec:text-[rgb(var(--oc-cyan))]">
        {species.name}
      </span>
      {species.scientificName && (
        <span dir="ltr" className="mt-1 block truncate text-nano italic text-neutral-500">
          {species.scientificName}
        </span>
      )}
    </Link>
  );
}

function dateParts(iso: string | null, numberLocale: string) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return {
    day: new Intl.DateTimeFormat(numberLocale, { day: "numeric" }).format(date),
    month: new Intl.DateTimeFormat(numberLocale, { month: "short" }).format(date),
    year: new Intl.DateTimeFormat(numberLocale, { year: "numeric" }).format(date),
  };
}

export function EventCard({ post, locale }: { post: PostSummary; locale: Locale }) {
  const numberLocale = locale === "en" ? "en-US" : "ar-EG";
  const href = postPath(locale, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;
  const when = dateParts(post.event_start_date ?? post.published_at, numberLocale);

  return (
    <article className="oc-frame group/ev relative flex w-[var(--oc-card-wide)] shrink-0 flex-col overflow-hidden rounded-[22px] p-1.5 hover:-translate-y-1.5">
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-[16/9] overflow-hidden rounded-[17px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset"
      >
        {image ? (
          <SkeletonImage
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="(min-width: 96rem) 440px, (min-width: 64rem) 404px, (min-width: 40rem) 360px, 86vw"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/ev:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent"
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(var(--oc-ink))]/85 via-transparent to-transparent"
        />

        {post.event_location && (
          <span className="oc-chip-cool absolute end-3 top-3 max-w-[60%] truncate rounded-full px-3 py-1 text-nano font-bold">
            {post.event_location}
          </span>
        )}
      </Link>

      <div className="relative flex flex-1 gap-4 px-4 pt-4 pb-5">
        {when && (
          <div className="oc-datestamp -mt-11 flex h-[74px] w-[66px] shrink-0 flex-col items-center justify-center rounded-[14px]">
            <span
              dir="ltr"
              className="font-heading text-[1.5rem] leading-none font-black text-white tabular-nums"
            >
              {when.day}
            </span>
            <span className="mt-1 text-nano font-bold tracking-[0.1em] text-accent-gold-bright uppercase">
              {when.month}
            </span>
            <span dir="ltr" className="mt-0.5 text-nano text-neutral-400 tabular-nums">
              {when.year}
            </span>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="line-clamp-2 font-heading text-[1.05rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/ev:text-[rgb(var(--oc-cyan))]">
            <Link href={href}>{post.title}</Link>
          </h3>
          <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">
            {post.excerpt}
          </p>
        </div>
      </div>
    </article>
  );
}

export function StoryCard({ post, locale }: { post: PostSummary; locale: Locale }) {
  const t = useTranslations("ocean");
  const href = postPath(locale, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  return (
    <article className="oc-frame group/st relative flex w-[var(--oc-card-wide)] shrink-0 items-stretch gap-4 overflow-hidden rounded-[20px] p-3 hover:-translate-y-1">
      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-square w-[96px] shrink-0 overflow-hidden rounded-[14px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset sm:w-[112px]"
      >
        {image ? (
          <SkeletonImage
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="112px"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/st:scale-[1.09]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.16)] to-transparent"
          />
        )}
      </Link>

      <span aria-hidden="true" className="oc-readmark w-px shrink-0 rounded-full opacity-70" />

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 py-0.5">
        <h3 className="line-clamp-2 font-heading text-[1.02rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/st:text-[rgb(var(--oc-cyan))]">
          <Link href={href}>{post.title}</Link>
        </h3>
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">
          {post.excerpt}
        </p>
        <p className="mt-0.5 flex items-center gap-2 text-nano font-bold tracking-[0.12em] text-accent-gold/80 uppercase">
          {t("archive.read")}
          {post.reading_minutes !== null && (
            <>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-neutral-600" />
              <span className="font-semibold tracking-normal text-neutral-500 normal-case">
                {t("readingMinutes", { n: post.reading_minutes })}
              </span>
            </>
          )}
        </p>
      </div>
    </article>
  );
}

export function MemorialCard({ post, locale }: { post: PostSummary; locale: Locale }) {
  const t = useTranslations("ocean");
  const href = postPath(locale, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  return (
    <article className="oc-memorial group/mem relative flex min-h-[248px] flex-1 flex-col overflow-hidden rounded-[20px] transition-transform duration-700 ease-cine hover:-translate-y-1">
      {image && (
        <Image
          src={image}
          unoptimized={needsUnoptimized(image)}
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 45vw, 90vw"
          className="-z-10 object-cover opacity-[0.22] grayscale transition-opacity duration-[1400ms] ease-cine group-hover/mem:opacity-[0.34]"
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(3,7,11)] via-[rgb(3,7,11)]/75 to-[rgb(3,7,11)]/45"
      />

      <div className="flex flex-1 flex-col items-center justify-center px-5 py-8 text-center">
        <span className="text-nano font-black tracking-[0.3em] text-neutral-500 uppercase">
          {t("archive.gone")}
        </span>

        <span aria-hidden="true" className="oc-memorial-rule my-4 h-px w-16" />

        <h3 className="font-heading text-[1.12rem] leading-snug font-black text-white/90 transition-colors duration-500 group-hover/mem:text-white">
          <Link
            href={href}
            className="outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <span aria-hidden="true" className="absolute inset-0" />
            {post.title}
          </Link>
        </h3>

        <span aria-hidden="true" className="oc-memorial-rule my-4 h-px w-16" />

        <p className="line-clamp-3 text-caption leading-relaxed text-neutral-400/90">
          {post.excerpt}
        </p>
      </div>
    </article>
  );
}

const RISK_SCALE = ["LC", "NT", "VU", "EN", "CR", "EW", "EX"] as const;

const RISK_TINT = [
  "110 189 132",
  "168 196 110",
  "214 190 96",
  "222 152 74",
  "222 104 84",
  "200 76 92",
  "168 64 96",
] as const;

export function StatusCard({
  post,
  status,
  locale,
}: {
  post: PostSummary;
  status: string | null;
  locale: Locale;
}) {
  const t = useTranslations("ocean");
  const href = postPath(locale, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  const level = status ? RISK_SCALE.indexOf(status as (typeof RISK_SCALE)[number]) : -1;
  const graded = level >= 0;
  const tint = graded ? RISK_TINT[level] : "122 208 235";
  const label =
    status && t.has(`archive.iucn.${status}` as "archive.iucn.CR")
      ? t(`archive.iucn.${status}` as "archive.iucn.CR")
      : t("abyss.endangeredHeading");

  return (
    <article
      className="oc-frame group/stat relative flex min-h-[300px] flex-1 flex-col overflow-hidden rounded-[20px] p-1.5 hover:-translate-y-1"
      style={{ "--oc-sev": tint } as CSSProperties}
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-[16/10] overflow-hidden rounded-[15px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset"
      >
        {image ? (
          <SkeletonImage
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="(min-width: 64rem) 26vw, (min-width: 40rem) 45vw, 90vw"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/stat:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent"
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(var(--oc-ink))]/85 to-transparent"
        />
      </Link>

      <div className="relative -mt-5 mx-2.5 rounded-[12px] border border-[rgb(var(--oc-sev)/0.45)] bg-[rgb(4,12,19)] px-3.5 py-2.5 shadow-[0_10px_28px_-16px_rgba(0,0,0,0.95)]">
        <p
          className="text-nano font-black tracking-[0.16em] uppercase"
          style={{ color: `rgb(${tint})` }}
        >
          {label}
        </p>

        {graded && (
          <div
            className="oc-gauge-track mt-2"
            role="img"
            aria-label={`${t("archive.riskLabel")}: ${label}`}
          >
            {RISK_SCALE.map((grade, i) => (
              <span
                key={grade}
                className="oc-gauge-seg"
                data-lit={i <= level ? "true" : "false"}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-3.5 pb-5">
        <h3 className="line-clamp-2 font-heading text-[1.02rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/stat:text-[rgb(var(--oc-cyan))]">
          <Link href={href}>{post.title}</Link>
        </h3>
        <p className="line-clamp-3 text-caption leading-relaxed text-neutral-400">
          {post.excerpt}
        </p>
      </div>
    </article>
  );
}

export function Duel({ duel, locale }: { duel: OceanDuel; locale: Locale }) {
  const t = useTranslations("ocean");
  const href = comparePath(locale, duel.slug);

  return (
    <article className="oc-frame group/duel relative flex w-[var(--oc-card-wide)] shrink-0 flex-col overflow-hidden rounded-[22px] p-1.5 hover:-translate-y-1.5">
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <Link
        href={href}
        aria-label={duel.title}
        className="relative block aspect-[16/10] overflow-hidden rounded-[17px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset"
      >
        <span aria-hidden="true" className="absolute inset-0 grid grid-cols-2">
          {[duel.left, duel.right].map((side, i) => (
            <span key={i} className="relative block overflow-hidden">
              {side?.image ? (
                <SkeletonImage
                  src={side.image}
                  unoptimized={needsUnoptimized(side.image)}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 96rem) 220px, (min-width: 64rem) 202px, (min-width: 40rem) 180px, 43vw"
                  className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/duel:scale-[1.07]"
                />
              ) : (
                <span className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent" />
              )}
            </span>
          ))}
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[rgb(var(--oc-cyan)/0.6)] shadow-[0_0_18px_3px_rgb(var(--oc-cyan)/0.45)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(var(--oc-ink))]/80 via-transparent to-[rgb(var(--oc-ink))]/25"
        />

        {duel.left && duel.right && (
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-nano font-bold text-white/90">
            <span className="truncate [text-shadow:0_1px_10px_rgba(0,0,0,0.95)]">
              {duel.left.name}
            </span>
            <span className="oc-chip shrink-0 rounded-full px-2.5 py-0.5 tracking-[0.12em] uppercase">
              {t("duels.versus")}
            </span>
            <span className="truncate text-end [text-shadow:0_1px_10px_rgba(0,0,0,0.95)]">
              {duel.right.name}
            </span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-4 pb-5">
        <h3 className="font-heading text-[1.1rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/duel:text-[rgb(var(--oc-cyan))]">
          <Link href={href}>{duel.title}</Link>
        </h3>
        <p className="line-clamp-3 text-caption leading-relaxed text-neutral-400">
          {duel.summary}
        </p>
      </div>
    </article>
  );
}
