import type { Metadata } from "next";
import { LegendsScreen } from "@/components/studio/legends/legends-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.legends.label };

export default async function StudioLegendsPage() {
  await requireStudioSection("legends");
  return <LegendsScreen />;
}
