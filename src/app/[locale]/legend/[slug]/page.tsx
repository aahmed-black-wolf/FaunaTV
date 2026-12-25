import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegendScreen } from "@/components/legends/legend-screen";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { LegendJsonLd } from "@/components/legends/legend-json-ld";
import {
  getLegendForMetadata,
  getLegendPage,
} from "@/lib/catalog/catalog-queries";
import { buildLegendMetadata } from "@/lib/legends/legend-metadata";
import { resolveLocale } from "@/i18n/resolve-locale";
import { safe } from "@/lib/cache/safe";
import { ContentUnavailable } from "@/components/layout/content-unavailable";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildLegendMetadata(slug, resolveLocale(locale));
}

export default async function LegendPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const [result, pageResult, chrome] = await Promise.all([
    safe(`legend ${slug}`, () => getLegendForMetadata(slug)),
    safe(`legend page ${slug}`, () => getLegendPage(slug)),
    getChromeNav(locale),
  ]);
  if (result.error || pageResult.error) return <ContentUnavailable locale={locale} />;
  const data = result.data;
  const pageData = pageResult.data;

  if (!data || !pageData) notFound();

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} locale={locale} />
      <LegendScreen data={pageData} chrome={chrome} />
    </>
  );
}
