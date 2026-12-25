"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchAllCategories } from "@/lib/db/categories";
import { studioKeys } from "@/lib/studio/query-keys";
import type { Category } from "@/lib/catalog/categories";

const NO_CATEGORIES: Category[] = [];

export function useCategories(): Category[] {
  const { data } = useQuery({ queryKey: studioKeys.categories, queryFn: fetchAllCategories });
  return data ?? NO_CATEGORIES;
}
