import { notFound } from "next/navigation";
import { getCategoryStrict } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await safe(`category ${slug}`, () => getCategoryStrict(slug));
  if (!category.error && !category.data) notFound();
  return children;
}
