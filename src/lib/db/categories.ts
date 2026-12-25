import { supabase } from "@/lib/supabase/client";
import { toCategory, type Category } from "@/lib/catalog/categories";
import { CATEGORY_COLUMNS } from "@/lib/db/columns";
import type { ContentCategoryRow } from "@/types/database";

export async function fetchAllCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("content_categories")
    .select(CATEGORY_COLUMNS)
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return ((data ?? []) as unknown as ContentCategoryRow[]).map(toCategory);
}
