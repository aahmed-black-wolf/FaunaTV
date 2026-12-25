import "server-only";
import { MEDIA_BUCKET } from "@/lib/storage";
import { publicDb } from "@/lib/supabase/public";

export async function pingDatabase(): Promise<void> {
  const { error } = await publicDb.from("legends").select("id").limit(1);
  if (error) throw error;
}

export async function pingStorage(): Promise<void> {
  const { error } = await publicDb.storage.from(MEDIA_BUCKET).list("", { limit: 1 });
  if (error) throw error;
}

export async function pingAuth(): Promise<void> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/health`, {
    headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`auth health answered ${response.status}`);
}
