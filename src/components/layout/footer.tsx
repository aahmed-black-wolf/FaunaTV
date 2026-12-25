"use client";

import { useLocale, useTranslations } from "next-intl";
import NextLink from "next/link";
import { AdSlot } from "@/components/ads/ad-slot";
import { Logo } from "@/components/brand/logo";
import { Wordmark } from "@/components/brand/wordmark";
import { ConsentPreferencesButton } from "@/components/consent/consent-preferences-button";
import { ArrowUpIcon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import type { ChromeNav } from "@/lib/layout/chrome";

const LIBRARY_LINKS = [
  { href: "/blog", labelKey: "blog.title" },
  { href: "/animals", labelKey: "knowledge.animalsTitle" },
  { href: "/legends", labelKey: "knowledge.legendsTitle" },
  { href: "/compare", labelKey: "knowledge.compareTitle" },
  { href: "/events", labelKey: "knowledge.eventsTitle" },
  { href: "/endangered", labelKey: "knowledge.endangeredTitle" },
  { href: "/extinct", labelKey: "knowledge.extinctTitle" },
] as const;

const SITE_LINKS = [
  { href: "/about", labelKey: "footer.links.about" },
  { href: "/contact", labelKey: "footer.links.contact" },
  { href: "/legal", labelKey: "footer.links.trustCenter" },
  { href: "/legal/terms", labelKey: "footer.links.terms" },
  { href: "/legal/privacy", labelKey: "footer.links.privacy" },
  { href: "/legal/cookies", labelKey: "footer.links.cookies" },
  { href: "/legal/copyright", labelKey: "footer.links.copyright" },
  { href: "/legal/dmca", labelKey: "footer.links.dmca" },
] as const;

const SMALL_LINK =
  "inline-flex min-h-10 items-center text-caption text-neutral-400 transition-colors duration-200 hover:text-white md:min-h-8";

export function Footer({ chrome }: { chrome: ChromeNav }) {
  const t = useTranslations();
  const locale = useLocale();
  const otherLocale = locale === "en" ? "ar" : "en";

  return (
    <footer className="mt-8 border-t border-white/10 bg-black/45">
      <div className="page-container pt-10 pb-6 md:pt-12">
        <div className="grid gap-x-12 gap-y-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,0.8fr)]">
          <div>
            <Link
              href="/"
              aria-label={t("header.homeAria")}
              className="inline-flex items-center gap-3 rounded-full"
            >
              <Logo size={52} halo={false} />
              <Wordmark label={t("brand")} slogan={t("slogan")} className="text-[1.4rem]" />
            </Link>
            <p className="mt-4 max-w-sm text-body leading-relaxed text-neutral-400">
              {t("footer.tagline")}
            </p>
          </div>

          <FooterLinks
            title={t("footer.libraryHeading")}
            links={LIBRARY_LINKS.map(({ href, labelKey }) => ({ href, label: t(labelKey) }))}
          />
          <FooterLinks
            title={t("footer.worldsHeading")}
            links={chrome.worlds.map(({ href, title }) => ({ href, label: title }))}
          />
          <FooterLinks
            title={t("footer.topLegendsHeading")}
            links={chrome.topLegends.map(({ href, name }) => ({ href, label: name }))}
            isNarrow
          />
        </div>

        <div className="mt-9 border-t border-white/10 pt-4">
          <nav aria-label={t("footer.siteNavAria")}>
            <ul className="flex flex-wrap items-center gap-x-6">
              {SITE_LINKS.map(({ href, labelKey }) => (
                <li key={href}>
                  <Link href={href} className={SMALL_LINK}>
                    {t(labelKey)}
                  </Link>
                </li>
              ))}
              <li>
                <ConsentPreferencesButton />
              </li>
              <li>
                <NextLink
                  href={otherLocale === "en" ? "/en" : "/"}
                  hrefLang={otherLocale}
                  lang={otherLocale}
                  className={SMALL_LINK}
                >
                  {otherLocale === "en" ? "English" : "العربية"}
                </NextLink>
              </li>
            </ul>
          </nav>

          <div className="mt-2 flex items-center justify-between gap-4">
            <p className="text-caption text-neutral-500">
              © {new Date().getFullYear()} {t("brand")}. {t("footer.copyright")}
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="header-button flex shrink-0 items-center gap-2 px-4 text-caption font-semibold"
            >
              {t("footer.backToTop")}
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <AdSlot slot="footer" className="!mt-8 !mb-0" />
      </div>
    </footer>
  );
}

function FooterLinks({
  title,
  links,
  isNarrow = false,
}: {
  title: string;
  links: { href: string; label: string }[];
  /** One column once it sits beside the others. */
  isNarrow?: boolean;
}) {
  if (links.length === 0) return null;

  return (
    <nav aria-label={title}>
      <h2 className="font-sans text-body font-bold text-white">{title}</h2>
      <ul className={`mt-2 grid grid-cols-2 gap-x-6 ${isNarrow ? "sm:grid-cols-3 lg:grid-cols-1" : "sm:grid-cols-3 lg:grid-cols-2"}`}>
        {links.map(({ href, label }) => (
          <li key={href} className="min-w-0">
            <Link
              href={href}
              className="flex min-h-10 items-center text-caption text-neutral-300 underline-offset-4 sm:text-body transition-colors duration-200 hover:text-accent-gold-bright hover:underline md:min-h-9"
            >
              <bdi className="truncate">{label}</bdi>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
