import type { Metadata } from "next";
import { ChaptersScreen } from "@/components/studio/chapters/chapters-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.chapters.label };

export default async function StudioChaptersPage() {
  await requireStudioSection("chapters");
  return <ChaptersScreen />;
}
