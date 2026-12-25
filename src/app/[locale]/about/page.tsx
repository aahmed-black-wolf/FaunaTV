import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { LinkButton } from "@/components/ui/button";
import { MapPinIcon } from "@/components/ui/icon";
import { CONTACT, operatorName } from "@/lib/legal/entity";
import { ORGANIZATION_ID, websiteId } from "@/lib/seo/entity";
import { resolveLocale } from "@/i18n/resolve-locale";
import {
  SITE_NAME,
  SITE_URL,
  SITE_DESCRIPTION,
  clampDescription,
  localizedUrl,
  pageMetadata,
} from "@/lib/seo/site";

const PATH = "/about";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale });
  const title = t("aboutPage.title");
  const description = clampDescription(t("aboutPage.lede"));

  return pageMetadata({ locale, path: PATH, title, description });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale });
  const sections = t.raw("aboutPage.sections") as { title: string; body: string }[];
  const chrome = await getChromeNav(locale);

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${localizedUrl(PATH, locale)}#webpage`,
    url: localizedUrl(PATH, locale),
    name: t("aboutPage.title"),
    description: t("aboutPage.lede"),
    inLanguage: locale,
    isPartOf: { "@id": websiteId(locale) },
    mainEntity: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME[locale],
      legalName: operatorName(locale),
      description: SITE_DESCRIPTION[locale],
      url: SITE_URL,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: CONTACT.city[locale],
        addressCountry: "EG",
      },
    },
  };

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={aboutSchema} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-5xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
          <header className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
              />
              <span className="text-caption font-bold tracking-[0.28em] text-accent-gold">
                {t("aboutPage.eyebrow")}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
              {t("aboutPage.title")}
            </h1>

            <p className="mt-6 text-body leading-[1.95] text-neutral-400 md:text-lg">
              {t("aboutPage.lede")}
            </p>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.03] px-4 py-2 text-caption text-neutral-400">
              <MapPinIcon className="h-3.5 w-3.5 text-accent-gold/70" />
              <span>{CONTACT.address[locale]}</span>
            </p>
          </header>

          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {sections.map((section, index) => (
              <section
                key={section.title}
                className="rounded-2xl border border-edge bg-white/[0.02] p-6 md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="font-heading text-caption font-black tracking-[0.2em] text-accent-gold/60"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-3 font-heading text-h4 font-black text-white">
                  {section.title}
                </h2>
                <p className="mt-4 text-body leading-body text-neutral-400">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <section
            id="editorial"
            aria-labelledby="about-editorial"
            className="mt-4 scroll-mt-32 rounded-2xl border border-edge bg-white/[0.02] p-6 md:p-8"
          >
            <h2 id="about-editorial" className="font-heading text-h4 font-black text-white">
              {t("aboutPage.editorialTitle")}
            </h2>
            <p className="mt-4 text-body leading-body text-neutral-400">
              {t("aboutPage.editorialBody")}
            </p>
          </section>

          <section
            aria-labelledby="about-cta"
            className="mt-16 rounded-[24px] border border-accent-gold/20 bg-gradient-to-b from-accent-gold/[0.07] to-transparent p-8 text-center md:p-12"
          >
            <h2
              id="about-cta"
              className="font-heading text-h3 font-black text-white"
            >
              {t("aboutPage.ctaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-body leading-[1.9] text-neutral-400">
              {t("aboutPage.ctaBody")}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <LinkButton href="/contact" variant="accent" size="sm">
                {t("aboutPage.ctaPrimary")}
              </LinkButton>
              <LinkButton href="/" variant="secondary" size="sm">
                {t("aboutPage.ctaSecondary")}
              </LinkButton>
            </div>
          </section>
        </div>
      </main>
    </PageShell>
  );
}
