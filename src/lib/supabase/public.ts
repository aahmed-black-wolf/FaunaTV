import "server-only";
import { createClient } from "@supabase/supabase-js";
import { timeoutFetch } from "@/lib/timeout-fetch";

/** Anonymous server client for public content. It carries no visitor session, so its results are safe to cache. */
export const publicDb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: timeoutFetch } }
);
