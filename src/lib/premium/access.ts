import "server-only";

import { cache } from "react";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import type { SubscriptionPlanRow, UserSubscriptionRow } from "@/types/premium";

export const hasLegendAccess = cache(async (legendId: string): Promise<boolean> => {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const { data, error } = await supabase.rpc("has_legend_access", {
      p_legend_id: legendId,
    });
    if (error) {
      return false;
    }
    return data === true;
  } catch {
    return false;
  }
});

export type PremiumStatus = {
  isPremium: boolean;
  subscription: (UserSubscriptionRow & { plan: SubscriptionPlanRow | null }) | null;
};

const NOT_PREMIUM: PremiumStatus = { isPremium: false, subscription: null };

export const getPremiumStatus = cache(async (): Promise<PremiumStatus> => {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NOT_PREMIUM;

    const { data, error } = await supabase
      .from("user_subscriptions")
      .select("*, plan:subscription_plans(*)")
      .eq("status", "active")
      .gt("expires_at", new Date().toISOString())
      .order("expires_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error || !data) return NOT_PREMIUM;

    return {
      isPremium: true,
      subscription: data as UserSubscriptionRow & { plan: SubscriptionPlanRow | null },
    };
  } catch {
    return NOT_PREMIUM;
  }
});

export const getEntitledLegendIds = cache(async (): Promise<string[]> => {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const { data, error } = await supabase
      .from("entitlements")
      .select("legend_id")
      .eq("status", "active");

    if (error || !data) return [];
    return data.map((row) => row.legend_id as string);
  } catch {
    return [];
  }
});
