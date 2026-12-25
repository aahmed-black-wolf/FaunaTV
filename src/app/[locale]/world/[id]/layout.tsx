import { notFound } from "next/navigation";
import { resolveWorld } from "@/lib/catalog/catalog-queries";
import { safe } from "@/lib/cache/safe";

export default async function WorldLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const world = await safe(`world ${id}`, () => resolveWorld(id));
  if (!world.error && !world.data) notFound();
  return children;
}
