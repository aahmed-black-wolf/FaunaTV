// The bucket name predates the FaunaTV brand. Stored image URLs contain it, so it cannot be renamed.
export const MEDIA_BUCKET = "wild-legends-media";
export const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/avif"] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function isAllowedImageType(type: string): boolean {
  return (ALLOWED_IMAGE_TYPES as readonly string[]).includes(type);
}

/** Derived from the MIME type, never from the file name the client sent. */
export function imageObjectPath(mimeType: string): string {
  return `${Date.now()}-${crypto.randomUUID()}.${mimeType.split("/")[1]}`;
}
