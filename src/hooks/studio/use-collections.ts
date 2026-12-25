"use client";

import type {
  LegendInsert,
  LegendRow,
  LegendVideoInsert,
  LegendVideoRow,
  StoryChapterInsert,
  StoryChapterRow,
  TimelineInsert,
  TimelineRow,
  WorldInsert,
  WorldRow,
} from "@/types/database";
import { useAdminCollection } from "./use-admin-collection";

const BY_NAME = { column: "name", ascending: true };
const BY_ORDER = { column: "display_order", ascending: true };

export const useLegends = () => useAdminCollection<LegendRow, LegendInsert>("legends", BY_NAME);
export const useWorlds = () => useAdminCollection<WorldRow, WorldInsert>("worlds", BY_NAME);
export const useVideos = () =>
  useAdminCollection<LegendVideoRow, LegendVideoInsert>("legend_videos", BY_ORDER);
export const useChapters = () =>
  useAdminCollection<StoryChapterRow, StoryChapterInsert>("story_chapters", BY_ORDER);
export const useTimeline = () =>
  useAdminCollection<TimelineRow, TimelineInsert>("legend_timelines", BY_ORDER);
