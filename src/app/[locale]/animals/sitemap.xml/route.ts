import { entitySectionSitemap } from "@/lib/articles/section-sitemap";
import {
  animalPath,
  animalsIndexPath,
  getAllPublishedAnimalSlugs,
} from "@/lib/db/knowledge";

export const revalidate = 3600;

export function GET(): Promise<Response> {
  return entitySectionSitemap({
    indexPath: animalsIndexPath,
    entityPath: animalPath,
    read: getAllPublishedAnimalSlugs,
  });
}
