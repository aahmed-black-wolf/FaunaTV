"use client";

import { useTranslations } from "next-intl";
import { useReveal } from "@/hooks/common/use-reveal";
import { LinkButton } from "@/components/ui/button";
import { ArrowIcon, PlayIcon } from "@/components/ui/icon";

export function HomeCTA({ legendsCount }: { legendsCount: number }) {
  const revealRef = useReveal<HTMLElement>();
  const t = useTranslations();
  if (legendsCount === 0) return null;

  return (
    <section
      ref={revealRef}
      className="reveal relative py-24 text-center md:py-32"
    >
      <div className="page-container">
        <div className="glass-luxe border-luxe relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] px-6 py-20 md:px-16 md:py-24">
          <div className="ambient-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="luxe-orbit pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[720px] rounded-full border border-accent-gold/[0.12]"
          >
            <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold-bright shadow-[0_0_14px_3px_rgb(var(--accent-gold-rgb)/0.7)]" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <div className="mb-7 flex items-center justify-center gap-3">
              <span className="luxe-divider w-14" />
              <span className="text-nano font-bold tracking-[0.32em] text-accent-gold-bright">
                {t("home.cta.eyebrow")}
              </span>
              <span className="luxe-divider w-14" />
            </div>

            <h2 className="font-heading text-[clamp(2.2rem,1.4rem+3vw,3.75rem)] leading-[1.2] font-black">
              <span className="text-silk">{t("home.cta.titleLine1")}</span>
              <br />
              <span className="text-luxe">{t("home.cta.titleLine2")}</span>
            </h2>

            <p className="mx-auto mt-7 max-w-md text-body leading-[2] text-neutral-300/80">
              {t("home.cta.description", { count: legendsCount })}
            </p>

            <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <LinkButton href="#legends">
                <ArrowIcon direction="left" className="h-3.5 w-3.5" />
                {t("home.cta.exploreCta")}
              </LinkButton>
              <LinkButton href="#documentaries" variant="secondary">
                <PlayIcon className="h-3.5 w-3.5" />
                {t("home.cta.documentariesCta")}
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
