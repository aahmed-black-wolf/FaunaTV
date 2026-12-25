import type { SupabaseClient } from "@supabase/supabase-js";
import { isPrimarySuperAdmin } from "./admin-allowlist";
import { PERMISSIONS, type Permission } from "@/lib/studio/permissions";
import {
  resolvePermissions,
  type AdminUserPermissions,
} from "@/lib/studio/resolve-permissions";

export async function hasSuperAdminAccess(
  supabase: SupabaseClient,
  email: string | null | undefined
): Promise<boolean> {
  if (isPrimarySuperAdmin(email)) return true;

  const { data, error } = await supabase.rpc("is_active_admin");
  if (error) return false;
  if (data === true) return true;

  const { data: linked, error: linkError } = await supabase.rpc("link_admin_account");
  if (linkError || linked !== true) return false;

  const { data: recheck, error: recheckError } = await supabase.rpc("is_active_admin");
  return !recheckError && recheck === true;
}

export async function resolveAdminPermissions(
  supabase: SupabaseClient,
  userId: string,
  email: string | null | undefined
): Promise<Permission[]> {
  const { data, error } = await supabase
    .from("admin_users")
    .select("role_id, custom_permissions, status")
    .eq("user_id", userId)
    .maybeSingle();

  if (!error && data && data.status === "active") {
    return resolvePermissions(data as AdminUserPermissions);
  }

  if (isPrimarySuperAdmin(email)) return [...PERMISSIONS];

  return [];
}
