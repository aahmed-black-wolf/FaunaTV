import { useTranslations } from "next-intl";
import type { WorldRow } from "@/types/database";
import { localizeWorld } from "@/i18n/localize";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import type { Locale } from "@/i18n/routing";
import { localizedUrl, describe } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/json-ld";

export function WorldJsonLd({ world: worldRow, locale }: { world: WorldRow; locale: Locale }) {
  const world = localizeWorld(worldRow, locale);
  const t = useTranslations();
  const url = localizedUrl(`/world/${encodeURIComponent(world.id)}`, locale);

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    name: world.name,
    description: describe(locale, `${world.name} — ${t("worldPage.description")}`),
    url,
    image: world.cover_image_url ?? undefined,
    isPartOf: { "@id": websiteId(locale) },
    publisher: { "@id": ORGANIZATION_ID },
    ...contentRights(locale),
    inLanguage: locale,
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("common.home"), item: localizedUrl("/", locale) },
      { "@type": "ListItem", position: 2, name: world.name, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={collection} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
