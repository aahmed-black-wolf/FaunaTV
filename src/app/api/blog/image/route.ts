import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isPrimarySuperAdmin } from "@/lib/auth/admin-allowlist";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";
import { removeArticleImage, setArticleImage } from "@/lib/db/article-images";
import { articleIdSchema } from "@/lib/schemas/api";
import { isAllowedImageType, MAX_IMAGE_BYTES } from "@/lib/storage";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const PRIVATE = { "Cache-Control": "private, no-store" } as const;

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

async function isOwner(): Promise<boolean> {
  const supabase = await createSupabaseReadOnlyServerClient();
  const { data } = await supabase.auth.getUser();
  return isPrimarySuperAdmin(data.user?.email);
}

async function change(run: () => Promise<boolean>, notFound: string): Promise<NextResponse> {
  try {
    if (!(await run())) return fail(notFound, 404);
  } catch (error) {
    console.error("[blog/image] change failed", error);
    return fail("تعذر تنفيذ العملية. حاول مرة أخرى.", 500);
  }
  // Expire at once: the editor reloads the page right after this and must see the new image.
  revalidateTag(CACHE_TAGS.content, { expire: 0 });
  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ canEdit: await isOwner() }, { headers: PRIVATE });
}

export async function PUT(request: Request) {
  if (!(await isOwner())) return fail("غير مصرَّح لك.", 403);

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  const articleId = articleIdSchema.safeParse(form?.get("articleId"));
  if (!(file instanceof File) || !articleId.success) return fail("الملف ومعرّف المقال مطلوبان.");
  if (!isAllowedImageType(file.type)) return fail("نوع الملف غير مدعوم.");
  if (file.size > MAX_IMAGE_BYTES) return fail("حجم الملف يتجاوز 5MB.");

  return change(() => setArticleImage(articleId.data, file), "المقال غير موجود.");
}

export async function DELETE(request: Request) {
  if (!(await isOwner())) return fail("غير مصرَّح لك.", 403);

  const body = (await request.json().catch(() => null)) as { articleId?: unknown } | null;
  const articleId = articleIdSchema.safeParse(body?.articleId);
  if (!articleId.success) return fail("معرّف المقال مطلوب.");

  return change(() => removeArticleImage(articleId.data), "لا توجد صورة مميزة لهذا المقال.");
}
