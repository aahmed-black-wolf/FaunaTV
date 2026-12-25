import { NextResponse } from "next/server";
import { isPrimarySuperAdmin } from "@/lib/auth/admin-allowlist";
import {
  fetchAccessCodes,
  fetchLegendPremiumFlag,
  insertAccessCode,
  setAccessCodeActive,
} from "@/lib/db/access-codes";
import { generateAccessCode } from "@/lib/premium/access-code";
import {
  accessCodeStatusSchema,
  legendIdSchema,
  newAccessCodeSchema,
  readJson,
} from "@/lib/schemas/api";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_CODE_ATTEMPTS = 3;

const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });

function dbFailure(action: string, error: unknown) {
  console.error(`[access-codes] ${action} failed`, error);
  return json({ error: "db_error" }, 500);
}

/** Anyone but the owner gets a 404, so the endpoint does not reveal that it exists. */
async function requireOwner(): Promise<
  { ok: true; userId: string } | { ok: false; response: NextResponse }
> {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isPrimarySuperAdmin(user.email)) {
    return { ok: false, response: json({ error: "not_found" }, 404) };
  }
  if (!hasServiceRole()) {
    console.error("[access-codes] SUPABASE_SERVICE_ROLE_KEY is not configured");
    return { ok: false, response: json({ error: "not_configured" }, 503) };
  }
  return { ok: true, userId: user.id };
}

export async function GET(request: Request) {
  const owner = await requireOwner();
  if (!owner.ok) return owner.response;

  const legendId = legendIdSchema.safeParse(new URL(request.url).searchParams.get("legendId"));
  if (!legendId.success) return json({ error: "missing_legend" }, 400);

  try {
    return json({ codes: await fetchAccessCodes(createSupabaseServiceClient(), legendId.data) });
  } catch (error) {
    return dbFailure("list", error);
  }
}

export async function POST(request: Request) {
  const owner = await requireOwner();
  if (!owner.ok) return owner.response;

  const body = await readJson(request, newAccessCodeSchema);
  if (!body) return json({ error: "invalid_body" }, 400);

  const db = createSupabaseServiceClient();
  try {
    const legend = await fetchLegendPremiumFlag(db, body.legendId);
    if (!legend) return json({ error: "legend_not_found" }, 404);
    if (!legend.is_premium) return json({ error: "legend_not_premium" }, 400);

    for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt += 1) {
      const created = await insertAccessCode(db, {
        code: generateAccessCode(),
        legend_id: body.legendId,
        duration_hours: body.durationHours,
        max_redemptions: body.maxRedemptions,
        created_by: owner.userId,
        note: body.note?.slice(0, 200) ?? null,
        valid_until: body.validUntil ?? null,
      });
      if (created) return json({ code: created });
    }
  } catch (error) {
    return dbFailure("create", error);
  }
  return json({ error: "collision" }, 500);
}

export async function PATCH(request: Request) {
  const owner = await requireOwner();
  if (!owner.ok) return owner.response;

  const body = await readJson(request, accessCodeStatusSchema);
  if (!body) return json({ error: "invalid_body" }, 400);

  try {
    const code = await setAccessCodeActive(createSupabaseServiceClient(), body.id, body.isActive);
    return json({ code, note: "existing_access_unchanged" });
  } catch (error) {
    return dbFailure("update", error);
  }
}
