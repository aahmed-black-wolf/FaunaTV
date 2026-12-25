import { notFound } from "next/navigation";
import { getLegendForMetadata } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";

export default async function OceanLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const legend = await safe(`legend ${id}`, () => getLegendForMetadata(id));
  if (!legend.error && !legend.data) notFound();
  return children;
}
