import "server-only";
import { createClient } from "@supabase/supabase-js";
import { timeoutFetch } from "@/lib/timeout-fetch";

const url = process.env.BLOG_SUPABASE_URL;
const key = process.env.BLOG_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error("Missing BLOG_SUPABASE_URL or BLOG_SUPABASE_PUBLISHABLE_KEY environment variables.");
}

/** Articles, animals and comparisons live in their own Supabase project. Read-only, no visitor session. */
export const contentDb = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
  global: { fetch: timeoutFetch },
});
