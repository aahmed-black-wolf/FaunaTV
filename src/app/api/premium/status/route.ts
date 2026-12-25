import { NextResponse } from "next/server";
import { getPremiumStatus, getEntitledLegendIds } from "@/lib/premium/access";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [status, entitledLegendIds] = await Promise.all([
      getPremiumStatus(),
      getEntitledLegendIds(),
    ]);

    const plan = status.subscription?.plan ?? null;

    return NextResponse.json(
      {
        isPremium: status.isPremium,
        subscription: status.subscription
          ? {
              planId: status.subscription.plan_id,
              planNameAr: plan?.name_ar ?? null,
              planNameEn: plan?.name_en ?? null,
              billingInterval: plan?.billing_interval ?? null,
              expiresAt: status.subscription.expires_at,
              startedAt: status.subscription.started_at,
            }
          : null,
        purchasedLegends: entitledLegendIds.length,
        entitledLegendIds,
      },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch {
    return NextResponse.json(
      { isPremium: false, subscription: null, purchasedLegends: 0, entitledLegendIds: [] },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }
}
