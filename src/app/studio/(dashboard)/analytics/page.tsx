import type { Metadata } from "next";
import { AnalyticsScreen } from "@/components/studio/analytics/analytics-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.analytics.label };

export default async function StudioAnalyticsPage() {
  await requireStudioSection("analytics");
  return <AnalyticsScreen />;
}
