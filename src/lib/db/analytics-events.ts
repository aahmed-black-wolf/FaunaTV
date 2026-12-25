import type { SupabaseClient } from "@supabase/supabase-js";

export type AnalyticsEvent = {
  type: string;
  session_id: string;
  user_id?: string | null;
  path?: string | null;
  referrer?: string | null;
  country?: string | null;
  city?: string | null;
  device_type?: string | null;
  browser?: string | null;
  os?: string | null;
  screen_width?: number | null;
  screen_height?: number | null;
  language?: string | null;
  metadata: Record<string, unknown>;
};

export async function insertAnalyticsEvent(db: SupabaseClient, event: AnalyticsEvent): Promise<void> {
  const { error } = await db.from("analytics_events").insert(event);
  if (error) throw error;
}
