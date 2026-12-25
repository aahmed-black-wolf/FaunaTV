export type BillingInterval = "week" | "month" | "year";

export type PaymentStatus =
  | "pending"
  | "processing"
  | "paid"
  | "failed"
  | "cancelled"
  | "refunded"
  | "expired";

export type EntitlementSource = "purchase" | "admin_grant" | "gift" | "promotional";

export type SubscriptionPlanRow = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  billing_interval: BillingInterval;
  interval_count: number;
  price_usd_minor: number;
  compare_at_usd_minor: number | null;
  paypal_plan_id: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type PremiumSettingsRow = {
  id: boolean;
  fallback_currency: string;
  updated_at: string;
};

export type PaymentTransactionRow = {
  id: string;
  user_id: string;
  kind: "subscription" | "legend";
  plan_id: string | null;
  legend_id: string | null;
  status: PaymentStatus;
  amount_usd_minor: number;
  charged_amount_minor: number;
  charged_currency: string;
  fx_rate: number;
  fx_source: string | null;
  fx_fetched_at: string | null;
  paymob_intention_id: string | null;
  paymob_order_id: string | null;
  paymob_transaction_id: string | null;
  failure_reason: string | null;
  created_at: string;
  updated_at: string;
  paid_at: string | null;
};

export type UserSubscriptionRow = {
  id: string;
  user_id: string;
  plan_id: string;
  transaction_id: string | null;
  status: "active" | "expired" | "cancelled";
  started_at: string;
  expires_at: string;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
};

export type EntitlementRow = {
  id: string;
  user_id: string;
  legend_id: string;
  source: EntitlementSource;
  transaction_id: string | null;
  granted_by: string | null;
  status: "active" | "revoked";
  expires_at: string | null;
  created_at: string;
  revoked_at: string | null;
  note: string | null;
};

export type PremiumAccess = {
  hasAccess: boolean;
};

export type ResolvedPrice = {
  usdMinor: number;
  chargedMinor: number;
  currency: string;
  rate: number;
  rateSource: string;
  rateFetchedAt: string;
  display: string;
  isFallback: boolean;
  requestedCurrency: string | null;
};
