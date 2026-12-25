import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  ContentCategoryRow,
  LegendRow,
  LegendVideoRow,
  LegendWorldLink,
  StoryChapterRow,
  TimelineRow,
  WorldRow,
} from "@/types/database";
import {
  CARD_COLUMNS,
  CATEGORY_COLUMNS,
  FEED_VIDEO_COLUMNS,
  LEGEND_COLUMNS,
  LEGEND_VIDEO_COLUMNS,
  RELATED_CANDIDATE_LIMIT,
  RELATED_COLUMNS,
  STORY_CHAPTER_COLUMNS,
  TIMELINE_COLUMNS,
  WORLD_COLUMNS,
} from "@/lib/db/columns";
import type { RawFeed, VideoWithLegend } from "@/lib/catalog/build-feed";
import type { LegendCardRow } from "@/lib/catalog/card-projection";
import { FALLBACK_CATEGORIES, toCategory, type Category } from "@/lib/catalog/categories";
import type { LegendExtras, RelatedRow, TimelineTitleRow } from "@/types/catalog";

/**
 * Every read of the app database that visitors trigger. The caller passes the client, so the
 * server and the browser share one set of queries. Moving to another database means rewriting
 * this file, not its callers.
 *
 * Reads throw on failure. Returning an empty list instead would let an outage be cached as
 * "no content".
 */
type Db = SupabaseClient;

type Result = { data: unknown; error: { message: string } | null };

function unwrap<T>(label: string, result: Result): T {
  if (result.error) throw new Error(`${label}: ${result.error.message}`);
  return result.data as T;
}

function rows<T>(label: string, result: Result): T[] {
  return unwrap<T[] | null>(label, result) ?? [];
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function fetchLegend(db: Db, slug: string): Promise<LegendRow | null> {
  return unwrap(
    `legend(${slug})`,
    await db.from("legends").select(LEGEND_COLUMNS).eq("slug", slug).maybeSingle()
  );
}

export async function fetchLegendVideos(db: Db, legendId: string): Promise<LegendVideoRow[]> {
  return rows(
    `legend videos(${legendId})`,
    await db
      .from("legend_videos")
      .select(LEGEND_VIDEO_COLUMNS)
      .eq("legend_id", legendId)
      .order("display_order", { ascending: true })
  );
}

export async function fetchLegendExtras(
  db: Db,
  legendId: string,
  category: string
): Promise<LegendExtras> {
  const label = `legend extras(${legendId})`;
  const [videos, chapters, timeline, related] = await Promise.all([
    fetchLegendVideos(db, legendId),
    db
      .from("story_chapters")
      .select(STORY_CHAPTER_COLUMNS)
      .eq("legend_id", legendId)
      .order("display_order", { ascending: true }),
    db
      .from("legend_timelines")
      .select(TIMELINE_COLUMNS)
      .eq("legend_id", legendId)
      .order("display_order", { ascending: true }),
    db
      .from("legends")
      .select(RELATED_COLUMNS)
      .eq("category", category)
      .neq("id", legendId)
      .order("created_at", { ascending: false })
      .limit(RELATED_CANDIDATE_LIMIT),
  ]);

  return {
    videos,
    chapters: rows<StoryChapterRow>(label, chapters),
    timeline: rows<TimelineRow>(label, timeline),
    relatedRows: rows<RelatedRow>(label, related),
  };
}

export async function fetchWorld(db: Db, id: string): Promise<WorldRow | null> {
  // Older world links carry a text slug. Postgres rejects those as a uuid, so skip the query.
  if (!UUID_PATTERN.test(id)) return null;
  return unwrap(
    `world(${id})`,
    await db.from("worlds").select(WORLD_COLUMNS).eq("id", id).maybeSingle()
  );
}

export async function fetchLegendWorld(db: Db, legendId: string): Promise<WorldRow | null> {
  const [link] = rows<Pick<LegendWorldLink, "world_id">>(
    `legend world(${legendId})`,
    await db.from("legend_worlds").select("world_id").eq("legend_id", legendId).limit(1)
  );
  return link ? fetchWorld(db, link.world_id) : null;
}

export async function fetchLegendsInCategory(db: Db, slug: string): Promise<LegendCardRow[]> {
  return rows(
    `category legends(${slug})`,
    await db
      .from("legends")
      .select(CARD_COLUMNS)
      .eq("category", slug)
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
  );
}

export async function fetchActiveCategories(db: Db): Promise<Category[]> {
  return rows<ContentCategoryRow>(
    "categories",
    await db
      .from("content_categories")
      .select(CATEGORY_COLUMNS)
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
  ).map(toCategory);
}

export async function fetchRawFeed(db: Db): Promise<RawFeed> {
  const [legendRows, videoRows, worldRows, linkRows, categories] = await Promise.all([
    db.from("legends").select(CARD_COLUMNS).order("created_at", { ascending: true }).limit(500),
    db
      .from("legend_videos")
      .select(FEED_VIDEO_COLUMNS)
      .order("created_at", { ascending: true })
      .limit(500),
    db.from("worlds").select(WORLD_COLUMNS).order("created_at", { ascending: true }).limit(100),
    db.from("legend_worlds").select("legend_id,world_id").limit(5000),
    fetchActiveCategories(db).catch(() => FALLBACK_CATEGORIES),
  ]);

  const legends = rows<LegendCardRow>("feed legends", legendRows);
  return {
    legends,
    videos: attachLegends(rows<FeedVideoRow>("feed videos", videoRows), legends),
    worlds: rows<WorldRow>("feed worlds", worldRows),
    legendWorlds: rows<LegendWorldLink>("feed world links", linkRows),
    categories,
  };
}

type FeedVideoRow = Omit<VideoWithLegend, "legends">;

export function attachLegends(videos: FeedVideoRow[], legends: LegendCardRow[]): VideoWithLegend[] {
  const byId = new Map(legends.map((legend) => [legend.id, legend]));
  return videos.map((video) => {
    const legend = video.legend_id ? byId.get(video.legend_id) : undefined;
    return {
      ...video,
      legends: legend
        ? {
            slug: legend.slug,
            name: legend.name,
            name_en: legend.name_en,
            category: legend.category,
            quote: legend.quote,
            quote_en: legend.quote_en,
            desc_text: legend.desc_text,
            desc_text_en: legend.desc_text_en,
            is_featured: legend.is_featured,
            is_premium: legend.is_premium,
            card_image_url: legend.card_image_url,
            backdrop_image_url: legend.backdrop_image_url,
          }
        : null,
    };
  });
}

export async function fetchTimelineTitles(db: Db): Promise<TimelineTitleRow[]> {
  return rows(
    "timeline titles",
    await db.from("legend_timelines").select("legend_id,title,title_en")
  );
}
