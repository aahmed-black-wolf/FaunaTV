import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";
import { legendHref } from "@/lib/catalog/card-projection";

type ProfileRow = {
  id: string;
  full_name: string;
  date_of_birth: string | null;
  created_at: string;
};

export type ActivityItem = { id: string; label: string; href: string };

export type ProfileData = {
  profile: ProfileRow | null;
  stats: { legendsViewed: number; storiesRead: number; videosWatched: number };
  reading: ActivityItem[];
  watching: ActivityItem[];
};

type ActivityContent = {
  title: string;
  legends: { name: string; slug: string; category: string } | null;
} | null;

const ACTIVITY_LIMIT = 5;

function toActivity(id: string, content: ActivityContent): ActivityItem[] {
  if (!content?.legends) return [];
  return [
    { id, label: `${content.legends.name} — ${content.title}`, href: legendHref(content.legends) },
  ];
}

async function countRows(table: string, userId: string): Promise<number> {
  const { count, error } = await supabase
    .from(table)
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);
  if (error) throw new Error(error.message);
  return count ?? 0;
}

export async function fetchProfile(user: User): Promise<ProfileData> {
  const [profile, legendsViewed, storiesRead, videosWatched, reading, watching] = await Promise.all([
    supabase
      .from("profiles")
      .select("id,full_name,date_of_birth,created_at")
      .eq("id", user.id)
      .maybeSingle(),
    countRows("legend_views", user.id),
    countRows("chapter_reads", user.id),
    countRows("video_watches", user.id),
    supabase
      .from("chapter_reads")
      .select("id, story_chapters(title, legends(name, slug, category))")
      .eq("user_id", user.id)
      .order("read_at", { ascending: false })
      .limit(ACTIVITY_LIMIT),
    supabase
      .from("video_watches")
      .select("id, legend_videos(title, legends(name, slug, category))")
      .eq("user_id", user.id)
      .order("watched_at", { ascending: false })
      .limit(ACTIVITY_LIMIT),
  ]);

  const failed = profile.error ?? reading.error ?? watching.error;
  if (failed) throw new Error(failed.message);

  const readingRows = (reading.data ?? []) as unknown as {
    id: string;
    story_chapters: ActivityContent;
  }[];
  const watchingRows = (watching.data ?? []) as unknown as {
    id: string;
    legend_videos: ActivityContent;
  }[];

  return {
    profile: profile.data as ProfileRow | null,
    stats: { legendsViewed, storiesRead, videosWatched },
    reading: readingRows.flatMap((row) => toActivity(row.id, row.story_chapters)),
    watching: watchingRows.flatMap((row) => toActivity(row.id, row.legend_videos)),
  };
}
