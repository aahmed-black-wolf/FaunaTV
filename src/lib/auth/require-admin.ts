import type { SupabaseClient, User } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { Permission } from "@/lib/studio/permissions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { hasSuperAdminAccess, resolveAdminPermissions } from "./admin-access";

type AdminCheck =
  | { ok: true; supabase: SupabaseClient; user: User }
  | { ok: false; status: 401 | 403 };

/** Passes when the signed-in admin holds at least one of the given permissions. */
export async function checkAdmin(anyOf: readonly Permission[]): Promise<AdminCheck> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, status: 401 };

  if (!(await hasSuperAdminAccess(supabase, user.email))) return { ok: false, status: 403 };
  const held = await resolveAdminPermissions(supabase, user.id, user.email);
  if (!anyOf.some((permission) => held.includes(permission))) return { ok: false, status: 403 };

  return { ok: true, supabase, user };
}

/** `checkAdmin` for route handlers: a failure is a ready response. */
export async function requireAdmin(
  anyOf: readonly Permission[]
): Promise<
  { ok: true; supabase: SupabaseClient; user: User } | { ok: false; response: NextResponse }
> {
  const admin = await checkAdmin(anyOf);
  if (admin.ok) return admin;
  const error = admin.status === 401 ? "يجب تسجيل الدخول." : "غير مصرَّح لك بتنفيذ هذا الإجراء.";
  return { ok: false, response: NextResponse.json({ error }, { status: admin.status }) };
}
