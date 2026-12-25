import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resolveLocale } from "@/i18n/resolve-locale";
import { translatorFor } from "@/i18n/translator";
import { SITE_NAME } from "@/lib/seo/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return {
    title: { absolute: `${translatorFor(locale)("notFound.title")} | ${SITE_NAME[locale]}` },
    robots: { index: false, follow: true },
  };
}

/** Any URL no other page answers: it still passes through the layout, so the 404 speaks its language. */
export default async function UnknownPage({ params }: Props) {
  resolveLocale((await params).locale);
  notFound();
}
