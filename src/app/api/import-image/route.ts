import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import { readJson, urlBodySchema } from "@/lib/schemas/api";
import { BodyTooLargeError, readLimited } from "@/lib/security/read-limited";
import { safeFetch, UnsafeUrlError } from "@/lib/security/ssrf";
import { saveImage } from "@/lib/db/media";
import { isAllowedImageType, MAX_IMAGE_BYTES } from "@/lib/storage";
import { CONTENT_PERMISSIONS } from "@/lib/studio/permissions";

export const runtime = "nodejs";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const admin = await requireAdmin(CONTENT_PERMISSIONS);
  if (!admin.ok) return admin.response;

  const body = await readJson(request, urlBodySchema);
  if (!body) return fail("الرابط غير صالح.");

  let image: Uint8Array;
  let mimeType: string;
  try {
    const response = await safeFetch(body.url);
    if (!response.ok) return fail(`فشل تحميل الصورة من الرابط (${response.status}).`);
    mimeType = response.headers.get("content-type")?.split(";")[0].trim() ?? "";
    if (!isAllowedImageType(mimeType)) {
      return fail("نوع الملف غير مدعوم. المسموح: PNG, JPEG, WebP, AVIF.");
    }
    image = await readLimited(response, MAX_IMAGE_BYTES);
  } catch (error) {
    if (error instanceof UnsafeUrlError) return fail("هذا الرابط غير مسموح به.");
    if (error instanceof BodyTooLargeError) return fail("حجم الملف يتجاوز الحد الأقصى (5MB).");
    return fail("تعذر الوصول إلى هذا الرابط.");
  }

  try {
    return NextResponse.json({ publicUrl: await saveImage(admin.supabase, image, mimeType) });
  } catch (error) {
    console.error("[import-image] upload failed", error);
    return fail("تعذر حفظ الصورة في المخزن.", 500);
  }
}
