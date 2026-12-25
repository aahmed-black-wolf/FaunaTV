import type { Permission } from "@/lib/studio/permissions";
import { supabase } from "@/lib/supabase/client";

export type AdminUserRow = {
  id: string;
  user_id: string | null;
  full_name: string;
  email: string;
  role_id: string;
  custom_permissions: Permission[] | null;
  status: "active" | "suspended";
  created_at: string;
  last_login_at: string | null;
};

export type AdminUserInput = Pick<
  AdminUserRow,
  "full_name" | "email" | "role_id" | "custom_permissions" | "status"
>;

export async function fetchAdminUsers(): Promise<AdminUserRow[]> {
  const { data, error } = await supabase
    .from("admin_users")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as AdminUserRow[];
}

/** Resolves to true when a registered account with this email was linked to the admin record. */
export async function saveAdminUser(id: string | null, values: AdminUserInput): Promise<boolean> {
  const table = supabase.from("admin_users");
  const { error } = id
    ? await table.update(values).eq("id", id).select("id").single()
    : await table.insert(values);
  if (error) throw new Error(error.message);

  const { data: linked } = await supabase.rpc("link_admin_account_by_email", {
    target_email: values.email,
  });
  return linked === true;
}

export async function deleteAdminUser(id: string): Promise<void> {
  const { error } = await supabase
    .from("admin_users")
    .delete()
    .eq("id", id)
    .select("id")
    .single();
  if (error) throw new Error(error.message);
}
