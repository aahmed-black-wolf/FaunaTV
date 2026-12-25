import type { Metadata } from "next";
import { OverviewScreen } from "@/components/studio/overview/overview-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.overview.label };

export default async function StudioOverviewPage() {
  await requireStudioSection("overview");
  return <OverviewScreen />;
}
