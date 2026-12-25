import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/components/ui/link";
import { Eyebrow } from "@/components/common/eyebrow";
import { LuxeTitle } from "@/components/common/luxe-title";
import { ChevronIcon } from "@/components/ui/icon";
import { needsUnoptimized } from "@/lib/images/image-source";
import type { Locale } from "@/i18n/routing";

export type OceanStat = { id: string; value: number; label: string };

export function OceanHero({
  backdrop,
  stats,
  locale,
}: {
  backdrop: string | null;
  stats: OceanStat[];
  locale: Locale;
}) {
  const t = useTranslations();
  const o = useTranslations("ocean");
  const numberLocale = locale === "en" ? "en-US" : "ar-EG";

  return (
    <section
      id="surface"
      data-ocean-zone="surface"
      className="relative isolate flex min-h-[86svh] flex-col justify-end overflow-hidden pb-14 md:min-h-[88svh] md:pb-20"
    >
      {backdrop && (
        <Image
          src={backdrop}
          unoptimized={needsUnoptimized(backdrop)}
          alt=""
          aria-hidden="true"
          fill
          priority
          quality={30}
          sizes="100vw"
          className="-z-30 scale-110 object-cover opacity-40 blur-[3px]"
        />
      )}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="ocean-surface absolute inset-x-0 top-0 h-[42%]" />
        <div className="ocean-shafts absolute -inset-x-[12%] top-0 h-[78%]" />
        <div className="ocean-caustics absolute -inset-[10%]" />
        <div className="ocean-motes absolute -inset-y-[30%] inset-x-0" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(3,12,18,0.55)_0%,rgba(3,12,18,0.1)_28%,rgba(3,12,18,0.55)_62%,rgba(3,12,18,0.93)_88%,#030c12_100%)]"
      />

      <div className="page-container relative">
        <nav
          aria-label={t("breadcrumbs.nav")}
          className="glass-luxe mb-8 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-caption font-medium"
        >
          <Link href="/" className="text-neutral-300/90 transition-colors duration-300 hover:text-[rgb(var(--ocean-glow))]">
            {t("common.home")}
          </Link>
          <ChevronIcon
            direction={locale === "en" ? "right" : "left"}
            className="h-3 w-3 shrink-0 text-neutral-500"
          />
          <span className="font-bold text-white">{o("title")}</span>
        </nav>

        <Eyebrow label={o("eyebrow")} size="lg" className="mb-5" />

        <h1 className="font-heading text-[clamp(3rem,1.4rem+7vw,7.5rem)] leading-[0.98] font-black tracking-[-0.025em]">
          <LuxeTitle title={o("title")} />
        </h1>

        <p className="mt-5 max-w-2xl font-heading text-[clamp(1.05rem,0.95rem+0.7vw,1.6rem)] leading-snug font-bold text-[rgb(var(--ocean-glow))]">
          {o("tagline")}
        </p>

        <p className="mt-4 max-w-xl text-lede leading-body text-neutral-300/80">{o("lede")}</p>

        {stats.length > 0 && (
          <dl className="glass-luxe mt-9 flex w-fit max-w-full flex-wrap items-center gap-y-4 rounded-2xl px-6 py-4 sm:px-7">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className={`flex flex-col-reverse pe-7 last:pe-0 sm:pe-9 ${
                  index > 0 ? "border-s border-white/10 ps-7 sm:ps-9" : ""
                }`}
              >
                <dt className="mt-1.5 text-micro font-semibold tracking-[0.1em] text-neutral-400">
                  {stat.label}
                </dt>
                <dd
                  dir="ltr"
                  className="font-heading text-[1.85rem] leading-none font-black text-white tabular-nums rtl:text-right"
                >
                  {stat.value.toLocaleString(numberLocale)}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <a
          href="#sunlight"
          className="group/cue mt-10 inline-flex items-center gap-3 rounded-full text-caption font-bold tracking-[0.14em] text-neutral-300/70 uppercase outline-none transition-colors duration-300 hover:text-[rgb(var(--ocean-glow))] focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.7)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          {o("scrollCue")}
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgb(var(--ocean-tint)/0.4)]"
          >
            <ChevronIcon direction="right" className="h-3.5 w-3.5 rotate-90" />
          </span>
        </a>
      </div>
    </section>
  );
}
