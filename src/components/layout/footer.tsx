"use client";

import { useLocale, useTranslations } from "next-intl";
import NextLink from "next/link";
import { Link } from "@/components/ui/link";
import { useReveal } from "@/hooks/common/use-reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eyebrow } from "@/components/common/eyebrow";
import { Wordmark } from "@/components/brand/wordmark";
import { Logo } from "@/components/brand/logo";
import {
  ArrowIcon,
  ArrowUpIcon,
  InstagramIcon,
  YoutubeIcon,
  FacebookIcon,
  XIcon,
} from "@/components/ui/icon";
import { ConsentPreferencesButton } from "@/components/consent/consent-preferences-button";
import { AdSlot } from "@/components/ads/ad-slot";
import type { ChromeNav } from "@/lib/layout/chrome";

const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", Icon: InstagramIcon },
  { id: "youtube", label: "YouTube", Icon: YoutubeIcon },
  { id: "facebook", label: "Facebook", Icon: FacebookIcon },
  { id: "x", label: "X", Icon: XIcon },
];

const SECTION_LINKS = [
  { href: "/animals", labelKey: "knowledge.animalsTitle" },
  { href: "/legends", labelKey: "knowledge.legendsTitle" },
  { href: "/compare", labelKey: "knowledge.compareTitle" },
  { href: "/events", labelKey: "knowledge.eventsTitle" },
  { href: "/endangered", labelKey: "knowledge.endangeredTitle" },
  { href: "/extinct", labelKey: "knowledge.extinctTitle" },
  { href: "/blog", labelKey: "blog.title" },
] as const;

const COMPANY_LINKS = [
  { href: "/about", labelKey: "footer.companyLinks.about" },
  { href: "/contact", labelKey: "footer.companyLinks.contact" },
  { href: "/legal/privacy", labelKey: "footer.companyLinks.privacy" },
] as const;

const LEGAL_LINKS = [
  { href: "/legal", labelKey: "footer.legalLinks.trustCenter" },
  { href: "/legal/terms", labelKey: "footer.legalLinks.terms" },
  { href: "/legal/privacy", labelKey: "footer.legalLinks.privacy" },
  { href: "/legal/cookies", labelKey: "footer.legalLinks.cookies" },
  { href: "/legal/copyright", labelKey: "footer.legalLinks.copyright" },
  { href: "/legal/dmca", labelKey: "footer.legalLinks.dmca" },
] as const;

export function Footer({ chrome }: { chrome: ChromeNav }) {
  const revealRef = useReveal<HTMLDivElement>();
  const t = useTranslations();
  const locale = useLocale();

  const { sections, topLegends, worlds } = chrome;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-black/30 via-black/75 to-black">
      <div aria-hidden="true" className="luxe-divider absolute inset-x-0 top-0" />
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute inset-x-0 -bottom-[0.18em] text-center font-luxe font-black tracking-[0.12em] text-[clamp(4rem,16vw,15rem)] leading-none whitespace-nowrap select-none"
      >
        <span className="bg-gradient-to-b from-accent-gold/[0.12] via-white/[0.04] to-transparent bg-clip-text text-transparent">
          FAUNATV
        </span>
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-[0.07]"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 100%, var(--accent-gold) 0%, transparent 70%)",
        }}
      />

      <div
        ref={revealRef}
        className="reveal relative wide-container py-16 md:py-20"
      >
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1.9fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={64} />
              <Wordmark label={t("brand")} className="text-[1.9rem]" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              {t("footer.tagline")}
            </p>

            <form
              className="mt-8"
              onSubmit={(e) => e.preventDefault()}
              aria-label={t("footer.newsletterAria")}
            >
              <p className="text-sm font-bold text-foreground">
                {t("footer.newsletterTitle")}
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-full border border-edge-strong bg-white/5 p-1.5 transition-colors duration-300 focus-within:border-accent-gold/60">
                <input
                  type="email"
                  required
                  placeholder={t("footer.emailPlaceholder")}
                  aria-label={t("footer.emailAria")}
                  className="w-full min-w-0 bg-transparent px-4 text-sm text-foreground placeholder:text-neutral-500 focus:outline-none"
                />
                <Button type="submit" variant="accent" size="sm" className="shrink-0">
                  {t("footer.subscribe")}
                  <ArrowIcon direction="left" className="h-3.5 w-3.5" />
                </Button>
              </div>
            </form>

            <div className="mt-8 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  title={`${label} — ${t("footer.comingSoon")}`}
                  aria-label={`${label} — ${t("footer.comingSoon")}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-white/[0.03] text-neutral-400 transition-all duration-300 hover:border-accent-gold/50 hover:bg-accent-gold/[0.08] hover:text-accent-gold"
                >
                  <Icon className="h-[17px] w-[17px]" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <Eyebrow label={t("footer.quickLinks")} />
              <ul className="mt-4 space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                  >
                    {t("footer.homeLink")}
                  </Link>
                </li>
                {sections.map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`/#${section.id}`}
                      className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                    >
                      {section.title}
                    </Link>
                  </li>
                ))}
                {SECTION_LINKS.map((section) => (
                  <li key={section.href}>
                    <Link
                      href={section.href}
                      className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                    >
                      {t(section.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {worlds.length > 0 && (
              <div>
                <Eyebrow label={t("footer.worldsHeading")} />
                <ul className="mt-4 space-y-3">
                  {worlds.map((world) => (
                    <li key={world.id}>
                      <Link
                        href={world.href}
                        className="group flex items-baseline gap-2 text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                      >
                        <span className="truncate">{world.title}</span>
                        <span className="shrink-0 text-micro text-neutral-500 transition-colors duration-300 group-hover:text-accent-gold/60">
                          {world.count}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {topLegends.length > 0 && (
              <div>
                <Eyebrow label={t("footer.topLegendsHeading")} />
                <ul className="mt-4 space-y-3">
                  {topLegends.map((legend) => (
                    <li key={legend.id}>
                      <Link
                        href={legend.href}
                        className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                      >
                        {legend.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-dashed border-edge bg-white/[0.02] px-6 py-6 sm:flex-row sm:items-center md:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="text-sm font-bold text-foreground">{t("footer.communityTitle")}</p>
              <Badge tone="neutral">{t("footer.comingSoon")}</Badge>
            </div>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-500">
              {t("footer.communityDescription")}
            </p>
          </div>
          <Button variant="ghost" size="sm" disabled className="shrink-0">
            {t("footer.communityCta")}
          </Button>
        </div>

        <nav
          aria-label={t("footer.companyNavAria")}
          className="mt-12 border-t border-edge pt-8"
        >
          <Eyebrow label={t("footer.companyHeading")} />
          <ul className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:text-accent-gold"
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav
          aria-label={t("footer.legalNavAria")}
          className="mt-8 border-t border-edge pt-8"
        >
          <Eyebrow label={t("footer.legalHeading")} />
          <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
            <li>
              <ConsentPreferencesButton />
            </li>
          </ul>
        </nav>

        <nav
          aria-label={t("header.languageAria")}
          className="mt-8 border-t border-edge pt-8"
        >
          <Eyebrow label={t("footer.languageHeading")} />
          <p className="mt-4 text-sm text-neutral-400">
            <NextLink
              href={locale === "en" ? "/" : "/en"}
              hrefLang={locale === "en" ? "ar" : "en"}
              lang={locale === "en" ? "ar" : "en"}
              className="font-semibold text-neutral-300 transition-colors duration-300 hover:text-accent-gold"
            >
              {locale === "en" ? "العربية" : "English"}
            </NextLink>
            <span className="mx-2 text-neutral-600">·</span>
            <span>{t("footer.languageNote")}</span>
          </p>
        </nav>

        <div className="mt-10 mb-[clamp(3rem,12vw,11rem)] flex flex-col items-center justify-between gap-4 border-t border-edge pt-6 sm:flex-row">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} {t("brand")} — {t("footer.copyright")}
          </p>
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            variant="ghost"
            size="sm"
          >
            {t("footer.backToTop")}
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </Button>
        </div>

        <AdSlot slot="footer" className="!mb-0 !mt-8" />
      </div>
    </footer>
  );
}
