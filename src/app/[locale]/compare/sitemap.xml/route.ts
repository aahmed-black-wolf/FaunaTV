import { entitySectionSitemap } from "@/lib/articles/section-sitemap";
import {
  comparePath,
  compareIndexPath,
  getAllPublishedComparisonSlugs,
} from "@/lib/db/knowledge";

export const revalidate = 3600;

export function GET(): Promise<Response> {
  return entitySectionSitemap({
    indexPath: compareIndexPath,
    entityPath: comparePath,
    read: getAllPublishedComparisonSlugs,
  });
}
