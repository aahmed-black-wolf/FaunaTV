import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { LegalDirectory, type DirectoryGroup } from "@/components/legal/legal-directory";
import { LegalContactPanel } from "@/components/legal/legal-contact-panel";
import { JsonLd } from "@/components/seo/json-ld";
import {
  DOCUMENTS,
  GROUP_LABELS,
  GROUP_ORDER,
  docsInGroup,
  latestUpdate,
  legalPath,
} from "@/lib/legal/registry";
import { formatLegalDate } from "@/lib/legal/entity";
import { contentRights } from "@/lib/seo/entity";
import { resolveLocale } from "@/i18n/resolve-locale";
import { clampDescription, localizedUrl, pageMetadata } from "@/lib/seo/site";
import { ClockIcon } from "@/components/ui/icon";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale });
  const title = t("legal.hubTitle");
  const description = clampDescription(t("legal.hubSubtitle"));

  return pageMetadata({ locale, path: "/legal", title, description });
}

export default async function LegalHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale });
  const chrome = await getChromeNav(locale);
  const updated = latestUpdate();

  const groups: DirectoryGroup[] = GROUP_ORDER.map((group) => ({
    id: group,
    title: GROUP_LABELS[group][locale].title,
    description: GROUP_LABELS[group][locale].description,
    entries: docsInGroup(group).map((doc) => ({
      slug: doc.slug,
      short: doc.content[locale].short,
      summary: doc.content[locale].summary,
      keywords: [...doc.content[locale].keywords],
    })),
  })).filter((group) => group.entries.length > 0);

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${localizedUrl("/legal", locale)}#webpage`,
    url: localizedUrl("/legal", locale),
    name: t("legal.hubTitle"),
    description: t("legal.hubSubtitle"),
    inLanguage: locale,
    dateModified: updated,
    ...contentRights(locale),
    hasPart: DOCUMENTS.map((doc) => ({
      "@type": "WebPage",
      name: doc.content[locale].title,
      url: localizedUrl(legalPath(doc.slug), locale),
    })),
  };

  return (
    <PageShell chrome={chrome}>
      <JsonLd data={collection} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <div className="wide-container relative pb-28 pt-32 md:pt-44">
          <header className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
              />
              <span className="text-caption font-bold tracking-[0.28em] text-accent-gold">
                {t("legal.hubEyebrow")}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
              {t("legal.hubTitle")}
            </h1>

            <p className="mt-6 text-body leading-[1.95] text-neutral-400 md:text-lg">
              {t("legal.hubSubtitle")}
            </p>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.03] px-4 py-2 text-caption text-neutral-400">
              <ClockIcon className="h-3.5 w-3.5 text-accent-gold/70" />
              <span>{t("legal.lastReviewed")}</span>
              <time dateTime={updated} className="font-semibold text-neutral-200">
                {formatLegalDate(updated, locale)}
              </time>
            </p>
          </header>

          <div className="mt-14">
            <LegalDirectory
              groups={groups}
              locale={locale}
              labels={{
                filterPlaceholder: t("legal.filterPlaceholder"),
                filterAria: t("legal.filterAria"),
                noResults: t("legal.filterNoResults"),
              }}
            />
          </div>

          <LegalContactPanel locale={locale} />
        </div>
      </main>
    </PageShell>
  );
}
