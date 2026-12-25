import { siteGraph } from "@/lib/seo/entity";
import type { Locale } from "@/i18n/routing";
import { JsonLd } from "./json-ld";

export function SiteJsonLd({ locale }: { locale: Locale }) {
  return <JsonLd data={siteGraph(locale)} />;
}
