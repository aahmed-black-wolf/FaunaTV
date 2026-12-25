import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { LegalDocumentScreen } from "@/components/legal/legal-document-screen";
import { LegalJsonLd } from "@/components/legal/legal-json-ld";
import { getLegalDoc, legalSlugs } from "@/lib/legal/registry";
import { buildLegalMetadata } from "@/lib/legal/legal-metadata";
import { resolveLocale } from "@/i18n/resolve-locale";
import { LOCALES } from "@/lib/seo/site";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => legalSlugs().map((doc) => ({ locale, doc })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; doc: string }>;
}): Promise<Metadata> {
  const { locale, doc } = await params;
  return buildLegalMetadata(doc, resolveLocale(locale));
}

export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ locale: string; doc: string }>;
}) {
  const { locale: localeParam, doc: slug } = await params;
  const locale = resolveLocale(localeParam);

  const doc = getLegalDoc(slug);
  if (!doc) notFound();

  const chrome = await getChromeNav(locale);

  return (
    <PageShell chrome={chrome}>
      <LegalJsonLd doc={doc} locale={locale} />
      <LegalDocumentScreen doc={doc} locale={locale} />
    </PageShell>
  );
}
