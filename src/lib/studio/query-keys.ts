import type { AdminTableName } from "@/types/database";

export const studioKeys = {
  collection: (table: AdminTableName) => ["admin", "collection", table] as const,
  legendWorlds: ["admin", "legend-worlds"] as const,
  categories: ["admin", "categories"] as const,
  adminUsers: ["admin", "users"] as const,
  health: ["admin", "health"] as const,
  seoAudit: ["admin", "seo-audit"] as const,
  onlineNow: ["admin", "online-now"] as const,
  report: (name: string, args: Record<string, unknown>) => ["admin", "report", name, args] as const,
};
