const AUTH_COOKIE = /(?:^|;\s*)sb-[A-Za-z0-9-]+-auth-token(?:\.\d+)?=/;

export function hasAuthCookie(): boolean {
  if (typeof document === "undefined") return false;
  try {
    return AUTH_COOKIE.test(document.cookie);
  } catch {
    return false;
  }
}
