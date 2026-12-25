import { supabase } from "@/lib/supabase/client";
import type { AdminTableName } from "@/types/database";

export type SortOrder = { column: string; ascending: boolean };

export async function fetchRows<Row>(table: AdminTableName, order: SortOrder): Promise<Row[]> {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order(order.column, { ascending: order.ascending });
  if (error) throw new Error(error.message);
  return (data ?? []) as Row[];
}

export async function insertRow<Row, Insert>(table: AdminTableName, values: Insert): Promise<Row> {
  const { data, error } = await supabase
    .from(table)
    .insert(values as never)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Row;
}

/**
 * `.select().single()` turns a write that row-level security filtered out into an error.
 * Without it such a write affects zero rows and still reports success.
 */
export async function updateRow<Insert>(
  table: AdminTableName,
  id: string,
  values: Partial<Insert>
): Promise<void> {
  const { error } = await supabase
    .from(table)
    .update(values as never)
    .eq("id", id)
    .select("id")
    .single();
  if (error) throw new Error(error.message);
}

export async function deleteRow(table: AdminTableName, id: string): Promise<void> {
  const { error } = await supabase.from(table).delete().eq("id", id).select("id").single();
  if (error) throw new Error(error.message);
}

export async function saveOrder(table: AdminTableName, orderedIds: string[]): Promise<void> {
  const results = await Promise.all(
    orderedIds.map((id, index) =>
      supabase
        .from(table)
        .update({ display_order: index } as never)
        .eq("id", id)
    )
  );
  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(failed.error.message);
}
