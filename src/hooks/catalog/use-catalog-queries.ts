"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchRawFeed, fetchTimelineTitles } from "@/lib/db/catalog";

/** Loaded on demand so pages that never open the search do not pay for the Supabase client. */
async function browserDb() {
  return (await import("@/lib/supabase/client")).supabase;
}

export const catalogKeys = {
  feed: ["catalog", "feed"] as const,
  timelineTitles: ["catalog", "timeline-titles"] as const,
};

export function useCatalogFeed() {
  return useQuery({
    queryKey: catalogKeys.feed,
    queryFn: async () => fetchRawFeed(await browserDb()),
  });
}

export function useTimelineTitles() {
  return useQuery({
    queryKey: catalogKeys.timelineTitles,
    queryFn: async () => fetchTimelineTitles(await browserDb()),
  });
}
