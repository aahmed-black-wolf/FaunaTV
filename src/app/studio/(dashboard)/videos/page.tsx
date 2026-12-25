import type { Metadata } from "next";
import { VideosScreen } from "@/components/studio/videos/videos-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.videos.label };

export default async function StudioVideosPage() {
  await requireStudioSection("videos");
  return <VideosScreen />;
}
