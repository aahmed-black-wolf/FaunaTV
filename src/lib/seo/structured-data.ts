import { translatorFor } from "@/i18n/translator";
import { ORGANIZATION_ID, contentRights, websiteId } from "./entity";
import type { Locale } from "@/i18n/routing";
import { canonicalUrl, localizedPath } from "./site";

export interface Crumb {
  name: string;
  path?: string;
}

export function breadcrumbList(
  locale: Locale,
  trail: Crumb[],
  id: string
): Record<string, unknown> {
  const crumbs: Crumb[] = [{ name: translatorFor(locale)("common.home"), path: "/" }, ...trail];

  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      ...(index < crumbs.length - 1 && crumb.path
        ? { item: canonicalUrl(localizedPath(crumb.path, locale)) }
        : {}),
    })),
  };
}

export interface ListingItem {
  name: string;
  path: string;
  image?: string | null;
}

export function collectionPageGraph(options: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  items: ListingItem[];
  trail: Crumb[];
  startPosition?: number;
}): Record<string, unknown> {
  const url = canonicalUrl(localizedPath(options.path, options.locale));
  const start = options.startPosition ?? 1;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: options.name,
        description: options.description,
        inLanguage: options.locale,
        isPartOf: { "@id": websiteId(options.locale) },
        publisher: { "@id": ORGANIZATION_ID },
        ...contentRights(options.locale),
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        numberOfItems: options.items.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: options.items.map((item, index) => ({
          "@type": "ListItem",
          position: start + index,
          name: item.name,
          url: canonicalUrl(item.path),
          ...(item.image ? { image: item.image } : {}),
        })),
      },
      breadcrumbList(options.locale, options.trail, `${url}#breadcrumb`),
    ],
  };
}
