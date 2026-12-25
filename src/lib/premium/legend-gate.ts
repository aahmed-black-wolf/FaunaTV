import "server-only";

import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import {
  LEGEND_VIDEO_COLUMNS,
  STORY_CHAPTER_COLUMNS,
  TIMELINE_COLUMNS,
} from "@/lib/db/columns";
import type { LegendVideoRow, StoryChapterRow, TimelineRow } from "@/types/database";
import type { RawLegendData } from "@/types/catalog";
import { hasLegendAccess } from "./access";
import type { PremiumAccess } from "@/types/premium";

export async function resolveLegendGate(
  pageData: RawLegendData
): Promise<{ access: PremiumAccess; pageData: RawLegendData }> {
  if (!pageData.legend.is_premium) {
    return { access: { hasAccess: true }, pageData };
  }

  const hasAccess = await hasLegendAccess(pageData.legend.id);

  if (!hasAccess) {
    return { access: { hasAccess: false }, pageData };
  }

  return {
    access: { hasAccess: true },
    pageData: await withEntitledPayload(pageData),
  };
}

async function withEntitledPayload(pageData: RawLegendData): Promise<RawLegendData> {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const legendId = pageData.legend.id;

    const [chaptersRes, timelineRes, videosRes] = await Promise.all([
      supabase
        .from("story_chapters")
        .select(STORY_CHAPTER_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
      supabase
        .from("legend_timelines")
        .select(TIMELINE_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
      supabase
        .from("legend_videos")
        .select(LEGEND_VIDEO_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
    ]);

    return {
      ...pageData,
      chapters: (chaptersRes.data ?? pageData.chapters) as StoryChapterRow[],
      timeline: (timelineRes.data ?? pageData.timeline) as TimelineRow[],
      videos: (videosRes.data ?? pageData.videos) as LegendVideoRow[],
    };
  } catch {
    return pageData;
  }
}
