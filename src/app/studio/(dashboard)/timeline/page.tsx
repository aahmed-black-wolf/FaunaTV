import type { Metadata } from "next";
import { TimelineScreen } from "@/components/studio/timeline/timeline-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.timeline.label };

export default async function StudioTimelinePage() {
  await requireStudioSection("timeline");
  return <TimelineScreen />;
}
