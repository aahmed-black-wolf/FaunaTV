import type { Metadata } from "next";
import { AdminsScreen } from "@/components/studio/admins/admins-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.admins.label };

export default async function StudioAdminsPage() {
  await requireStudioSection("admins");
  return <AdminsScreen />;
}
