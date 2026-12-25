import type { SupabaseClient } from "@supabase/supabase-js";
import { imageObjectPath, MEDIA_BUCKET } from "@/lib/storage";

/** Stores an image under a generated name and returns its public URL. */
export async function saveImage(
  db: SupabaseClient,
  image: File | Uint8Array,
  mimeType: string
): Promise<string> {
  const path = imageObjectPath(mimeType);
  const bucket = db.storage.from(MEDIA_BUCKET);
  const { error } = await bucket.upload(path, image, { contentType: mimeType, upsert: false });
  if (error) throw error;
  return bucket.getPublicUrl(path).data.publicUrl;
}
