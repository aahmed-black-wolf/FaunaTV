import { notFound } from "next/navigation";
import { resolveLocale } from "@/i18n/resolve-locale";
import { getPostsByTag } from "@/lib/db/articles";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  let total: number | null = null;
  try {
    total = (await getPostsByTag(resolveLocale(locale), slug, 1, 1)).total;
  } catch {
  }
  if (total === 0) notFound();
  return children;
}
