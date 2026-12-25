import { resolveLocale } from "@/i18n/resolve-locale";
import { entityGone, getComparison } from "@/lib/db/knowledge";
import { safe } from "@/lib/cache/safe";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const decoded = decodeURIComponent(slug);
  const found = await safe(`getComparison ${decoded}`, () => getComparison(locale, decoded));
  if (!found.error && !found.data) await entityGone("comparison", locale, decoded);
  return children;
}
