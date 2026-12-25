"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/components/ui/link";
import { NotFoundScene } from "./not-found-scene";
import { Logo } from "@/components/brand/logo";
import { LuxeTitle } from "@/components/common/luxe-title";
import { ArrowIcon } from "@/components/ui/icon";
import { Wordmark } from "@/components/brand/wordmark";

const SECTIONS: Array<{ href: string; labelKey: "animalsTitle" | "compareTitle" | "eventsTitle" | "legendsTitle" }> = [
  { href: "/animals", labelKey: "animalsTitle" },
  { href: "/compare", labelKey: "compareTitle" },
  { href: "/events", labelKey: "eventsTitle" },
  { href: "/legends", labelKey: "legendsTitle" },
];

export function NotFoundView() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      <Link href="/" aria-label={t("header.homeAria")} className="group mb-10 flex items-center gap-3">
        <Logo size={40} />
        <Wordmark label={t("brand")} className="text-lg" />
      </Link>

      <NotFoundScene />

      <div className="glass-luxe border-luxe relative mt-10 w-full max-w-xl rounded-[2rem] px-6 py-10 md:px-10">
        <span className="animate-fade-up inline-flex items-center gap-2 text-micro font-bold tracking-[0.3em] text-accent-gold-bright [animation-delay:700ms]">
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-accent-gold" />
          {t("notFound.eyebrow")}
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-accent-gold" />
        </span>
        <h1 className="animate-fade-up mt-4 font-heading text-3xl font-black md:text-4xl [animation-delay:800ms]">
          <LuxeTitle title={t("notFound.title")} />
        </h1>
        <p className="animate-fade-up mx-auto mt-4 max-w-md text-body leading-body text-neutral-300/80 [animation-delay:900ms]">
          {t("notFound.body")}
        </p>

        <Link
          href="/"
          className="btn-luxe animate-fade-up mt-8 inline-flex items-center justify-center gap-3 rounded-full py-3 ps-8 pe-3 text-sm font-extrabold transition-transform duration-500 hover:scale-[1.03] [animation-delay:1000ms]"
        >
          {t("notFound.cta")}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/85 text-accent-gold-bright">
            <ArrowIcon direction={locale === "ar" ? "left" : "right"} className="h-3.5 w-3.5" />
          </span>
        </Link>

        <div className="mt-10 border-t border-white/[0.07] pt-7">
          <p className="text-micro font-bold tracking-[0.2em] text-neutral-500">{t("notFound.suggestionsHeading")}</p>
          <nav aria-label={t("notFound.suggestionsHeading")} className="mt-5 flex flex-wrap justify-center gap-2.5">
            {SECTIONS.map((section, i) => (
              <Link
                key={section.href}
                href={section.href}
                style={{ animationDelay: `${1100 + i * 80}ms` }}
                className="chip-luxe animate-suggestion-in rounded-full px-5 py-2 text-sm font-semibold"
              >
                {t(`knowledge.${section.labelKey}`)}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
