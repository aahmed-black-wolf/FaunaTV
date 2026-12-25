import type { Metadata } from "next";
import { DatabaseScreen } from "@/components/studio/database/database-screen";
import { requireStudioSection } from "@/lib/auth/studio-guard";
import { STUDIO_SECTIONS } from "@/lib/studio/sections";

export const metadata: Metadata = { title: STUDIO_SECTIONS.database.label };

export default async function StudioDatabasePage() {
  await requireStudioSection("database");
  return <DatabaseScreen />;
}
