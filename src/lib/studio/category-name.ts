import type { Category } from "@/lib/catalog/categories";

export function categoryName(categories: Category[], slug: string): string {
  return categories.find((category) => category.slug === slug)?.nameAr ?? slug;
}
