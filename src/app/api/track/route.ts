import { NextResponse } from "next/server";
import { insertAnalyticsEvent } from "@/lib/db/analytics-events";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { getClientIp, hitRateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { BodyTooLargeError, readLimited } from "@/lib/security/read-limited";

export const runtime = "nodejs";

const VALID_TYPES = new Set(["pageview", "search", "vital", "error", "security"]);
const RATE_LIMIT_MAX = 60;
const RATE_LIMIT_WINDOW = 60 * 1000;

const MAX_BODY_BYTES = 16 * 1024;
const MAX_METADATA_BYTES = 4 * 1024;
const MAX_SESSION_ID = 128;
const MAX_PATH = 512;
const MAX_REFERRER = 1024;
const MAX_SHORT_TEXT = 64;
const MAX_SCREEN_DIMENSION = 20_000;

function clampText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

function clampDimension(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const rounded = Math.round(value);
  return rounded > 0 && rounded <= MAX_SCREEN_DIMENSION ? rounded : null;
}

type TrackBody = {
  type?: string;
  path?: string;
  session_id?: string;
  authenticated?: boolean;
  user_id?: string | null;
  referrer?: string | null;
  device_type?: string;
  browser?: string;
  os?: string;
  screen_width?: number;
  screen_height?: number;
  language?: string;
  metadata?: Record<string, unknown>;
};

export async function POST(request: Request) {
  const retryAfter = hitRateLimit(`track:${getClientIp(request)}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW);
  if (retryAfter !== null) return tooManyRequests(retryAfter);

  let body: TrackBody;
  try {
    const bytes = await readLimited(request, MAX_BODY_BYTES);
    body = (JSON.parse(new TextDecoder().decode(bytes)) ?? {}) as TrackBody;
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
    }
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const sessionId = clampText(body.session_id, MAX_SESSION_ID);
  if (!body.type || !VALID_TYPES.has(body.type) || !sessionId) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const rawMetadata = body.metadata;
  if (
    rawMetadata !== undefined &&
    (typeof rawMetadata !== "object" || rawMetadata === null || Array.isArray(rawMetadata))
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const metadata = rawMetadata ?? {};
  if (JSON.stringify(metadata).length > MAX_METADATA_BYTES) {
    return NextResponse.json({ ok: false, error: "metadata_too_large" }, { status: 413 });
  }

  const supabase = await createSupabaseReadOnlyServerClient();

  let userId: string | null = null;
  if (body.authenticated === true || (typeof body.user_id === "string" && body.user_id.length > 0)) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userId = user?.id ?? null;
  }

  try {
    await insertAnalyticsEvent(supabase, {
      type: body.type,
      session_id: sessionId,
      user_id: userId,
      path: clampText(body.path, MAX_PATH),
      referrer: clampText(body.referrer, MAX_REFERRER),
      country: clampText(request.headers.get("cf-ipcountry"), MAX_SHORT_TEXT),
      city: clampText(request.headers.get("cf-ipcity"), MAX_SHORT_TEXT),
      device_type: clampText(body.device_type, MAX_SHORT_TEXT),
      browser: clampText(body.browser, MAX_SHORT_TEXT),
      os: clampText(body.os, MAX_SHORT_TEXT),
      screen_width: clampDimension(body.screen_width),
      screen_height: clampDimension(body.screen_height),
      language: clampText(body.language, MAX_SHORT_TEXT),
      metadata,
    });
  } catch (error) {
    console.error("[track] could not store an event", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
