import type { ReactNode } from "react";
import { StudioShell } from "@/components/studio/layout/studio-shell";
import { requireStudioAccess } from "@/lib/auth/studio-guard";
import { openSections } from "@/lib/studio/sections";

export default async function StudioDashboardLayout({ children }: { children: ReactNode }) {
  const permissions = await requireStudioAccess();
  return <StudioShell sections={openSections(permissions)}>{children}</StudioShell>;
}
