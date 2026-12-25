import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { LegalContactPanel } from "@/components/legal/legal-contact-panel";
import { JsonLd } from "@/components/seo/json-ld";
import { ClockIcon, MailIcon, MapPinIcon } from "@/components/ui/icon";
import { CONTACT, LEGAL_EMAILS, operatorName } from "@/lib/legal/entity";
import { ORGANIZATION_ID, websiteId } from "@/lib/seo/entity";
import { resolveLocale } from "@/i18n/resolve-locale";
import { SITE_NAME, SITE_URL, clampDescription, localizedUrl, pageMetadata } from "@/lib/seo/site";

const PATH = "/contact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale });
  const title = t("contactPage.title");
  const description = clampDescription(t("contactPage.subtitle"));

  return pageMetadata({ locale, path: PATH, title, description });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale });
  const chrome = await getChromeNav(locale);

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${localizedUrl(PATH, locale)}#webpage`,
    url: localizedUrl(PATH, locale),
    name: t("contactPage.title"),
    description: t("contactPage.subtitle"),
    inLanguage: locale,
    isPartOf: { "@id": websiteId(locale) },
    mainEntity: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME[locale],
      legalName: operatorName(locale),
      url: SITE_URL,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: CONTACT.city[locale],
        addressCountry: "EG",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: LEGAL_EMAILS.support,
          areaServed: "EG",
          availableLanguage: ["ar", "en"],
        },
      ],
    },
  };

  const details = [
    {
      key: "address",
      Icon: MapPinIcon,
      label: t("contactPage.addressLabel"),
      value: CONTACT.address[locale],
      href: null as string | null,
      note: t("contactPage.mapLabel"),
      ltr: false,
    },
    {
      key: "email",
      Icon: MailIcon,
      label: t("contactPage.emailLabel"),
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      note: t("contactPage.emailNote"),
      ltr: true,
    },
  ];

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={contactSchema} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <div className="relative reading-container pb-28 pt-32 md:pt-44">
          <header className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
              />
              <span className="text-caption font-bold tracking-[0.28em] text-accent-gold">
                {t("contactPage.eyebrow")}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
              {t("contactPage.title")}
            </h1>

            <p className="mt-6 text-body leading-[1.95] text-neutral-400 md:text-lg">
              {t("contactPage.subtitle")}
            </p>
          </header>

          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {details.map(({ key, Icon, label, value, href, note, ltr }) => {
              const body = (
                <>
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-accent-gold/70" />
                    <span className="text-micro font-bold tracking-[0.2em] text-neutral-500 uppercase">
                      {label}
                    </span>
                  </span>
                  <span
                    dir={ltr ? "ltr" : undefined}
                    className={`mt-4 font-heading text-h4 font-black text-white transition-colors duration-300 group-hover:text-accent-gold ${
                      ltr ? "[unicode-bidi:isolate]" : ""
                    }`}
                  >
                    {value}
                  </span>
                  <span className="mt-3 text-caption leading-[1.7] text-neutral-500">
                    {note}
                  </span>
                </>
              );

              return (
                <li key={key}>
                  {href ? (
                    <a
                      href={href}
                      className="group flex h-full flex-col rounded-2xl border border-edge bg-white/[0.02] p-6 transition-all duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group flex h-full flex-col rounded-2xl border border-edge bg-white/[0.02] p-6">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <section
            aria-labelledby="contact-response"
            className="mt-6 rounded-2xl border border-edge bg-white/[0.02] p-6 md:p-7"
          >
            <h2
              id="contact-response"
              className="flex items-center gap-2.5 font-heading text-h4 font-bold text-white"
            >
              <ClockIcon className="h-4 w-4 shrink-0 text-accent-gold/70" />
              {t("contactPage.responseTitle")}
            </h2>
            <p className="mt-3 text-caption leading-[1.85] text-neutral-400">
              {t("contactPage.responseBody")}
            </p>
          </section>

          <LegalContactPanel locale={locale} />
        </div>
      </main>
    </PageShell>
  );
}
