import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { hasSuperAdminAccess, resolveAdminPermissions } from "@/lib/auth/admin-access";
import {
  canOpen,
  openSections,
  STUDIO_ACCESS_DENIED,
  STUDIO_SECTIONS,
  type StudioSectionId,
} from "@/lib/studio/sections";
import type { Permission } from "@/lib/studio/permissions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/** The permissions of the signed-in admin. Cached per request: the layout and the page both ask. */
export const requireStudioAccess = cache(async (): Promise<Permission[]> => {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirect=/studio");
  if (!(await hasSuperAdminAccess(supabase, user.email))) redirect(STUDIO_ACCESS_DENIED);
  return resolveAdminPermissions(supabase, user.id, user.email);
});

/** Every studio page calls this first. A section the admin cannot open leads to one they can. */
export async function requireStudioSection(id: StudioSectionId): Promise<void> {
  const permissions = await requireStudioAccess();
  if (canOpen(STUDIO_SECTIONS[id], permissions)) return;
  redirect(openSections(permissions)[0]?.href ?? STUDIO_ACCESS_DENIED);
}
