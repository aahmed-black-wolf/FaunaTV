import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { redeemAccessCode } from "@/lib/db/access-codes";
import { clearRateLimit, hitRateLimit } from "@/lib/security/rate-limit";
import { normaliseAccessCode } from "@/lib/premium/access-code";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PRIVATE = { "Cache-Control": "private, no-store" } as const;

const MAX_ATTEMPTS = 10;
const WINDOW_MS = 10 * 60 * 1000;

export async function POST(request: Request) {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { ok: false, reason: "unauthenticated" },
      { status: 401, headers: PRIVATE }
    );
  }

  let body: { code?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400, headers: PRIVATE });
  }

  const rateLimitKey = `redeem:${user.id}`;
  if (hitRateLimit(rateLimitKey, MAX_ATTEMPTS, WINDOW_MS) !== null) {
    return NextResponse.json(
      { ok: false, reason: "rate_limited" },
      { status: 429, headers: PRIVATE }
    );
  }

  const code = typeof body.code === "string" ? normaliseAccessCode(body.code) : null;
  if (!code) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { headers: PRIVATE });
  }

  try {
    const result = await redeemAccessCode(supabase, code);
    if (result.ok) clearRateLimit(rateLimitKey);
    return NextResponse.json(result, { headers: PRIVATE });
  } catch (error) {
    console.error("[access-codes/redeem] rpc failed", error);
    return NextResponse.json(
      { ok: false, reason: "server_error" },
      { status: 500, headers: PRIVATE }
    );
  }
}
