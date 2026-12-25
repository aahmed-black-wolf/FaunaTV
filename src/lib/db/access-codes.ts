import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

const UNIQUE_VIOLATION = "23505";

export type NewAccessCode = {
  code: string;
  legend_id: string;
  duration_hours: number;
  max_redemptions: number;
  created_by: string;
  note: string | null;
  valid_until: string | null;
};

export type RedeemResult = {
  ok?: boolean;
  reason?: string;
  legendSlug?: string;
  expiresAt?: string;
};

export async function fetchAccessCodes(db: SupabaseClient, legendId: string): Promise<unknown[]> {
  const { data, error } = await db
    .from("access_codes")
    .select("*")
    .eq("legend_id", legendId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw error;
  return data ?? [];
}

export async function fetchLegendPremiumFlag(
  db: SupabaseClient,
  legendId: string
): Promise<{ id: string; is_premium: boolean } | null> {
  const { data, error } = await db
    .from("legends")
    .select("id, is_premium")
    .eq("id", legendId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

/** Returns null when the generated code already exists, so the caller can try another. */
export async function insertAccessCode(db: SupabaseClient, row: NewAccessCode): Promise<unknown | null> {
  const { data, error } = await db.from("access_codes").insert(row).select("*").single();
  if (error?.code === UNIQUE_VIOLATION) return null;
  if (error) throw error;
  return data;
}

export async function setAccessCodeActive(
  db: SupabaseClient,
  id: string,
  isActive: boolean
): Promise<unknown> {
  const { data, error } = await db
    .from("access_codes")
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export async function redeemAccessCode(db: SupabaseClient, code: string): Promise<RedeemResult> {
  const { data, error } = await db.rpc("redeem_access_code", { p_code: code });
  if (error) throw error;
  return (data ?? {}) as RedeemResult;
}
