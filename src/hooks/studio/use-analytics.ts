"use client";

import { useQuery } from "@tanstack/react-query";
import {
  auditSeo,
  countOnlineVisitors,
  fetchHealth,
  fetchReport,
  type ActiveUser,
  type ActivityFeedEntry,
  type ActivityPoint,
  type AnalyticsEvent,
  type DatabaseStats,
  type GeoBreakdown,
  type HeatmapPoint,
  type LocalizationStats,
  type OverviewStats,
  type PageviewBreakdown,
  type SearchStats,
  type TopLegend,
  type TopStory,
  type TopVideo,
  type TopWorld,
  type TrafficSource,
  type TrendingLegend,
} from "@/lib/db/admin-analytics";
import { studioKeys } from "@/lib/studio/query-keys";
import { toAsyncState } from "@/lib/studio/async-state";

const POLL_MS = 30_000;

function useReport<T>(name: string, args: Record<string, unknown> = {}) {
  const query = useQuery({
    queryKey: studioKeys.report(name, args),
    queryFn: () => fetchReport<T>(name, args),
  });
  return { state: toAsyncState(query) };
}

export const useOverviewStats = () => useReport<OverviewStats>("admin_overview_stats");
export const useActivityTimeseries = (days: number) =>
  useReport<ActivityPoint[]>("admin_activity_timeseries", { days });
export const useActivityHeatmap = () => useReport<HeatmapPoint[]>("admin_activity_heatmap");
export const useRecentActivityFeed = (limit: number) =>
  useReport<ActivityFeedEntry[]>("admin_recent_activity_feed", { limit_count: limit });
export const useMostActiveUsers = (limit: number) =>
  useReport<ActiveUser[]>("admin_most_active_users", { limit_count: limit });
export const useRecentEvents = (type: "error" | "security" | "vital", limit: number) =>
  useReport<AnalyticsEvent[]>("admin_recent_events", { event_type: type, limit_count: limit });

export const useTopLegends = (limit: number) =>
  useReport<TopLegend[]>("admin_top_legends", { limit_count: limit, ascending: false });
export const useLeastViewedLegends = (limit: number) =>
  useReport<TopLegend[]>("admin_top_legends", { limit_count: limit, ascending: true });
export const useTrendingLegends = (limit: number) =>
  useReport<TrendingLegend[]>("admin_trending_legends", { limit_count: limit });
export const useTopVideos = (limit: number) =>
  useReport<TopVideo[]>("admin_top_videos", { limit_count: limit });
export const useTopStories = (limit: number) =>
  useReport<TopStory[]>("admin_top_stories", { limit_count: limit });
export const useTopWorlds = (limit: number) =>
  useReport<TopWorld[]>("admin_top_worlds", { limit_count: limit });

export const useSearchStats = (limit: number) =>
  useReport<SearchStats>("admin_search_stats", { limit_count: limit });
export const usePageviewBreakdown = () =>
  useReport<PageviewBreakdown>("admin_pageview_breakdown");
export const useGeoBreakdown = () => useReport<GeoBreakdown>("admin_geo_breakdown");
export const useTrafficSources = () => useReport<TrafficSource[]>("admin_traffic_sources");
export const useDatabaseStats = () => useReport<DatabaseStats>("admin_database_stats");
export const useLocalizationStats = () =>
  useReport<LocalizationStats>("admin_localization_stats");

export function useHealthStatus() {
  return toAsyncState(
    useQuery({ queryKey: studioKeys.health, queryFn: fetchHealth, refetchInterval: POLL_MS })
  );
}

export function useSeoAudit() {
  return toAsyncState(useQuery({ queryKey: studioKeys.seoAudit, queryFn: auditSeo }));
}

export function useOnlineNow(): number | null {
  const { data } = useQuery({
    queryKey: studioKeys.onlineNow,
    queryFn: countOnlineVisitors,
    refetchInterval: POLL_MS,
  });
  return data ?? null;
}
