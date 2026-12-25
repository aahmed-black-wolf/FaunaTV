import { unstable_rethrow } from "next/navigation";
import { SUPABASE_TIMEOUT_MS } from "@/lib/timeout-fetch";

export { SUPABASE_TIMEOUT_MS, timeoutFetch } from "@/lib/timeout-fetch";

export type SafeResult<T> = { data: T; error: null } | { data: null; error: Error };

function withTimeout<T>(promise: Promise<T>, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`${label}: timed out after ${SUPABASE_TIMEOUT_MS}ms`)),
      SUPABASE_TIMEOUT_MS * 2
    );
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export async function safe<T>(label: string, read: () => Promise<T>): Promise<SafeResult<T>> {
  try {
    return { data: await withTimeout(read(), label), error: null };
  } catch (error) {
    unstable_rethrow(error);
    const err = error instanceof Error ? error : new Error(String(error));
    console.error(`[data] ${label} unavailable: ${err.message}`);
    return { data: null, error: err };
  }
}

export async function safeOr<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
  const result = await safe(label, read);
  return result.error ? fallback : result.data;
}
