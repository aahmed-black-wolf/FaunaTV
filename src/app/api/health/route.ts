import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import type { HealthStatus } from "@/lib/db/admin-analytics";
import { pingAuth, pingDatabase, pingStorage } from "@/lib/db/health";

export const runtime = "nodejs";

const SLOW_MS = 2000;

type Check = HealthStatus["api"];

async function check(ping: () => Promise<void>): Promise<Check> {
  const start = Date.now();
  try {
    await ping();
  } catch (error) {
    console.error("[health]", error);
    return { status: "down", latencyMs: null };
  }
  const latencyMs = Date.now() - start;
  return { status: latencyMs > SLOW_MS ? "degraded" : "operational", latencyMs };
}

export async function GET() {
  const admin = await requireAdmin(["can_view_analytics"]);
  if (!admin.ok) return admin.response;

  const start = Date.now();
  const [supabase, auth, storage] = await Promise.all([
    check(pingDatabase),
    check(pingAuth),
    check(pingStorage),
  ]);
  const latencyMs = Date.now() - start;

  return NextResponse.json({
    website: { status: "operational", latencyMs: 0 },
    api: { status: latencyMs > SLOW_MS ? "degraded" : "operational", latencyMs },
    supabase,
    auth,
    storage,
  } satisfies HealthStatus);
}
