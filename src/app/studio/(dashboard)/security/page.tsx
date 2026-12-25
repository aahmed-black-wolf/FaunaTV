import type { Metadata } from "next";
import { SecurityScreen } from "@/components/studio/security/security-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.security.label };

export default async function StudioSecurityPage() {
  await requireStudioSection("security");
  return <SecurityScreen />;
}
