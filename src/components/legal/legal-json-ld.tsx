import { useTranslations } from "next-intl";
import type { LegalDoc } from "@/lib/legal/types";
import { legalPath } from "@/lib/legal/registry";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import type { Locale } from "@/i18n/routing";
import { localizedUrl } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/json-ld";

export function LegalJsonLd({
  doc,
  locale,
}: {
  doc: LegalDoc;
  locale: Locale;
}) {
  const t = useTranslations();
  const content = doc.content[locale];
  const url = localizedUrl(legalPath(doc.slug), locale);

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: content.title,
    description: content.summary,
    inLanguage: locale,
    dateModified: doc.updated,
    isPartOf: { "@id": websiteId(locale) },
    publisher: { "@id": ORGANIZATION_ID },
    ...contentRights(locale),
    about: { "@id": ORGANIZATION_ID },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("common.home"), item: localizedUrl("/", locale) },
      { "@type": "ListItem", position: 2, name: t("legal.breadcrumb"), item: localizedUrl("/legal", locale) },
      { "@type": "ListItem", position: 3, name: content.short, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={breadcrumbs} />
    </>
  );
}
