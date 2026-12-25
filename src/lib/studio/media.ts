import { isAllowedImageType, MAX_IMAGE_BYTES } from "@/lib/storage";
import { saveImage } from "@/lib/db/media";
import { supabase } from "@/lib/supabase/client";
import { postJson } from "./http";

export async function uploadImage(file: File): Promise<string> {
  if (!isAllowedImageType(file.type)) {
    throw new Error("نوع الملف غير مدعوم. المسموح: PNG, JPEG, WebP, AVIF.");
  }
  if (file.size > MAX_IMAGE_BYTES) throw new Error("حجم الملف يتجاوز الحد الأقصى (5MB).");

  return saveImage(supabase, file, file.type);
}

export function isExternalImageUrl(url: string): boolean {
  return (
    /^https?:\/\//i.test(url) && !url.startsWith(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "\0")
  );
}

/** Copies an image from another site into our own storage, so it cannot disappear later. */
export async function importImage(url: string): Promise<string> {
  const { publicUrl } = await postJson<{ publicUrl: string }>(
    "/api/import-image",
    { url },
    "فشل استيراد الصورة."
  );
  return publicUrl;
}
