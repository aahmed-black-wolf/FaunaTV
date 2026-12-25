const OBJECT_PATH = "/storage/v1/object/public/";

export const MEDIA_ROUTE = "/api/media";

export type MediaTransform = { width: number; quality: number };

export function proxiedMediaUrl(src: string, transform?: MediaTransform): string {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }
  if (!url.hostname.endsWith(".supabase.co") || !url.pathname.startsWith(OBJECT_PATH)) {
    return src;
  }

  const projectRef = url.hostname.slice(0, -".supabase.co".length);
  const objectPath = url.pathname.slice(OBJECT_PATH.length);
  const base = `${MEDIA_ROUTE}/${projectRef}/${objectPath}`;
  if (!transform) return base;
  return `${base}?width=${transform.width}&quality=${transform.quality}`;
}
