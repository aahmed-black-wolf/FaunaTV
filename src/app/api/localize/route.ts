import { NextResponse } from "next/server";
import { translateArabicToEnglish, TranslationError } from "@/lib/ai/translate";
import { requireAdmin } from "@/lib/auth/require-admin";
import { readJson, translateBodySchema } from "@/lib/schemas/api";
import { hitRateLimit } from "@/lib/security/rate-limit";
import { CONTENT_PERMISSIONS } from "@/lib/studio/permissions";

export const runtime = "nodejs";

const MAX_PER_MINUTE = 20;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const admin = await requireAdmin(CONTENT_PERMISSIONS);
  if (!admin.ok) return admin.response;
  if (hitRateLimit(`localize:${admin.user.id}`, MAX_PER_MINUTE, 60_000) !== null) {
    return fail("طلبات ترجمة كثيرة. انتظر دقيقة ثم حاول مرة أخرى.", 429);
  }

  const body = await readJson(request, translateBodySchema);
  if (!body) return fail("طلب غير صالح أو النص أطول من المسموح.", 400);
  if (body.texts.length === 0 && body.pairs.length === 0) return NextResponse.json(body);

  try {
    return NextResponse.json(await translateArabicToEnglish(body));
  } catch (error) {
    if (error instanceof TranslationError) return fail(error.message, error.status);
    throw error;
  }
}
