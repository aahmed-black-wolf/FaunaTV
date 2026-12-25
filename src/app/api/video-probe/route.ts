import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import { readJson, urlBodySchema } from "@/lib/schemas/api";
import { safeFetch, UnsafeUrlError } from "@/lib/security/ssrf";
import { CONTENT_PERMISSIONS } from "@/lib/studio/permissions";

export const runtime = "nodejs";

const fail = (error: string) => NextResponse.json({ error }, { status: 400 });

export async function POST(request: Request) {
  const admin = await requireAdmin(CONTENT_PERMISSIONS);
  if (!admin.ok) return admin.response;

  const body = await readJson(request, urlBodySchema);
  if (!body) return fail("الرابط غير صالح.");

  let response: Response;
  try {
    response = await safeFetch(body.url, { method: "HEAD" });
  } catch (error) {
    if (error instanceof UnsafeUrlError) return fail("هذا الرابط غير مسموح به.");
    return fail("تعذر الوصول إلى هذا الرابط.");
  }
  if (!response.ok) return fail(`الخادم رفض الرابط (${response.status}).`);

  const length = Number(response.headers.get("content-length") ?? NaN);
  return NextResponse.json({
    contentType: response.headers.get("content-type")?.split(";")[0].trim() ?? "",
    bytes: Number.isFinite(length) ? length : null,
    acceptsRanges: (response.headers.get("accept-ranges") ?? "").toLowerCase().includes("bytes"),
  });
}
