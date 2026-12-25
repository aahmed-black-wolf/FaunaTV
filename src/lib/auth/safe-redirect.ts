const INTERNAL_BASE = "http://internal.invalid";

function isSafeInternalPath(value: string): boolean {
  if (!value.startsWith("/") || value.startsWith("//")) return false;
  try {
    return new URL(value, INTERNAL_BASE).origin === INTERNAL_BASE;
  } catch {
    return false;
  }
}

export function getSafeRedirectPath(value: string | null | undefined, fallback: string): string {
  if (typeof value === "string" && isSafeInternalPath(value)) return value;
  return fallback;
}
