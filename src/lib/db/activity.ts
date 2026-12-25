import { supabase } from "@/lib/supabase/client";

const ACTIVITY = {
  legendView: { table: "legend_views", column: "legend_id" },
  chapterRead: { table: "chapter_reads", column: "chapter_id" },
  videoWatch: { table: "video_watches", column: "video_id" },
} as const;

export type ActivityKind = keyof typeof ACTIVITY;

export async function recordActivity(
  kind: ActivityKind,
  userId: string,
  contentId: string
): Promise<void> {
  const { table, column } = ACTIVITY[kind];
  // The query is only sent once it is awaited.
  await supabase
    .from(table)
    .upsert(
      { user_id: userId, [column]: contentId },
      { onConflict: `user_id,${column}`, ignoreDuplicates: true }
    );
}
