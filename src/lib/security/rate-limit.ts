type Window = { count: number; expiresAt: number };

const MAX_TRACKED_KEYS = 5000;
const windows = new Map<string, Window>();

function dropExpired(now: number): void {
  for (const [key, window] of windows) {
    if (window.expiresAt <= now) windows.delete(key);
  }
}

/**
 * Counts one attempt. Returns the seconds to wait when the limit is passed, or null when allowed.
 * The counters live in this process, so with several instances each one has its own.
 */
export function hitRateLimit(key: string, maxRequests: number, windowMs: number): number | null {
  const now = Date.now();
  if (windows.size >= MAX_TRACKED_KEYS) dropExpired(now);

  const current = windows.get(key);
  if (!current || current.expiresAt <= now) {
    windows.set(key, { count: 1, expiresAt: now + windowMs });
    return null;
  }
  current.count += 1;
  return current.count > maxRequests ? Math.ceil((current.expiresAt - now) / 1000) : null;
}

export function clearRateLimit(key: string): void {
  windows.delete(key);
}

export function tooManyRequests(retryAfter: number): Response {
  return Response.json(
    { ok: false, error: "rate_limited" },
    { status: 429, headers: { "Retry-After": String(retryAfter) } }
  );
}

/** `x-forwarded-for` comes last because a visitor can send any value in it. */
export function getClientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}
