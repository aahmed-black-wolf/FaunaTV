const STORAGE_OBJECT_PATH = "/storage/v1/object/public/";

export function needsUnoptimized(src: string | null | undefined): boolean {
  if (!src) return true;
  try {
    const url = new URL(src);
    return !(
      url.hostname.endsWith(".supabase.co") && url.pathname.startsWith(STORAGE_OBJECT_PATH)
    );
  } catch {
    return true;
  }
}
