import { notFound } from "next/navigation";
import { getLegendForMetadata } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";

export default async function LegendLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const legend = await safe(`legend ${slug}`, () => getLegendForMetadata(slug));
  if (!legend.error && !legend.data) notFound();
  return children;
}
