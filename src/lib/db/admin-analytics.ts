import { supabase } from "@/lib/supabase/client";

export type OverviewStats = {
  total_users: number;
  active_users_today: number;
  new_users_today: number;
  total_legends: number;
  total_videos: number;
  total_stories: number;
  total_timeline_events: number;
  total_worlds: number;
  total_pageviews: number;
  total_video_plays: number;
  avg_session_seconds: number;
  bounce_rate_percent: number;
  returning_users: number;
  new_visitors_today: number;
};

export type ActivityPoint = {
  day: string;
  pageviews: number;
  new_users: number;
  video_plays: number;
  chapter_reads: number;
};

export type HeatmapPoint = { dow: number; hour: number; count: number };
export type ActivityFeedEntry = { kind: string; label: string; occurred_at: string };
export type ActiveUser = {
  user_id: string;
  full_name: string;
  pageview_count: number;
  last_seen: string;
};

export type AnalyticsEvent = {
  id: string;
  occurred_at: string;
  path: string | null;
  metadata: Record<string, unknown>;
};

export type TopLegend = {
  legend_id: string;
  name: string;
  slug: string;
  category: string;
  view_count: number;
};
export type TrendingLegend = { legend_id: string; name: string; slug: string; recent_views: number };
export type TopVideo = {
  video_id: string;
  title: string;
  legend_name: string | null;
  watch_count: number;
};
export type TopStory = {
  chapter_id: string;
  title: string;
  legend_name: string | null;
  read_count: number;
};
export type TopWorld = { world_id: string; name: string; view_count: number };

export type SearchStats = {
  total_searches: number;
  no_result_searches: number;
  top_queries: { query: string; count: number }[];
};

export type BreakdownItem = { key: string; count: number };
export type PageviewBreakdown = {
  devices: BreakdownItem[];
  browsers: BreakdownItem[];
  os: BreakdownItem[];
  languages: BreakdownItem[];
};
export type GeoBreakdown = { countries: BreakdownItem[]; cities: BreakdownItem[] };
export type TrafficSource = { source: string; count: number };

export type TableStat = { table: string; rows: number; size_bytes: number };
export type DatabaseStats = { tables: TableStat[]; storage_bytes: number };

export type LocalizationCategoryStats = { total: number; complete: number; none: number };
export type LocalizationStats = Record<
  "legends" | "chapters" | "timeline" | "videos" | "worlds",
  LocalizationCategoryStats
>;

export type SubsystemStatus = "operational" | "degraded" | "down";
export type CheckResult = { status: SubsystemStatus; latencyMs: number | null };
export type HealthStatus = Record<"website" | "api" | "supabase" | "auth" | "storage", CheckResult>;

export type SeoAudit = {
  totalLegends: number;
  missingDescription: number;
  missingCardImage: number;
  missingBackdropImage: number;
  totalWorlds: number;
  missingWorldCover: number;
  score: number;
};

/** The database functions check the caller's admin rights themselves. */
export async function fetchReport<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.rpc(name, args);
  if (error) throw new Error(error.message);
  return data as T;
}

export async function fetchHealth(): Promise<HealthStatus> {
  const response = await fetch("/api/health");
  if (!response.ok) throw new Error(String(response.status));
  return (await response.json()) as HealthStatus;
}

const ONLINE_WINDOW_MS = 5 * 60 * 1000;

export async function countOnlineVisitors(): Promise<number> {
  const { data, error } = await supabase
    .from("analytics_events")
    .select("session_id")
    .eq("type", "pageview")
    .gte("created_at", new Date(Date.now() - ONLINE_WINDOW_MS).toISOString());
  if (error) throw new Error(error.message);
  return new Set((data as { session_id: string }[]).map((row) => row.session_id)).size;
}

const countBlank = (values: (string | null)[]) => values.filter((value) => !value?.trim()).length;

export async function auditSeo(): Promise<SeoAudit> {
  const [legendsResult, worldsResult] = await Promise.all([
    supabase.from("legends").select("desc_text, card_image_url, backdrop_image_url"),
    supabase.from("worlds").select("cover_image_url"),
  ]);
  const failed = legendsResult.error ?? worldsResult.error;
  if (failed) throw new Error(failed.message);

  const legends = (legendsResult.data ?? []) as {
    desc_text: string | null;
    card_image_url: string | null;
    backdrop_image_url: string | null;
  }[];
  const worlds = (worldsResult.data ?? []) as { cover_image_url: string | null }[];

  const missingDescription = countBlank(legends.map((legend) => legend.desc_text));
  const missingCardImage = countBlank(legends.map((legend) => legend.card_image_url));
  const missingBackdropImage = countBlank(legends.map((legend) => legend.backdrop_image_url));
  const missingWorldCover = countBlank(worlds.map((world) => world.cover_image_url));

  const checks = legends.length * 3 + worlds.length;
  const missing = missingDescription + missingCardImage + missingBackdropImage + missingWorldCover;

  return {
    totalLegends: legends.length,
    missingDescription,
    missingCardImage,
    missingBackdropImage,
    totalWorlds: worlds.length,
    missingWorldCover,
    score: checks > 0 ? Math.round(((checks - missing) / checks) * 100) : 100,
  };
}
