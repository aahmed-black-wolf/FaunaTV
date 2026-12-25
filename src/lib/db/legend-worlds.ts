import { supabase } from "@/lib/supabase/client";
import type { LegendWorldLink } from "@/types/database";

export async function fetchLegendWorldLinks(): Promise<LegendWorldLink[]> {
  const { data, error } = await supabase.from("legend_worlds").select("legend_id, world_id");
  if (error) throw new Error(error.message);
  return (data ?? []) as LegendWorldLink[];
}

/** Adds before it removes, so a failure half way never leaves the legend with no worlds. */
export async function setLegendWorlds(
  legendId: string,
  current: string[],
  next: string[]
): Promise<void> {
  const added = next.filter((id) => !current.includes(id));
  const removed = current.filter((id) => !next.includes(id));

  if (added.length > 0) {
    const { error } = await supabase
      .from("legend_worlds")
      .insert(added.map((worldId) => ({ legend_id: legendId, world_id: worldId })));
    if (error) throw new Error(error.message);
  }
  if (removed.length > 0) {
    const { error } = await supabase
      .from("legend_worlds")
      .delete()
      .eq("legend_id", legendId)
      .in("world_id", removed);
    if (error) throw new Error(error.message);
  }
}
