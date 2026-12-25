import { articleSectionSitemap } from "@/lib/articles/section-sitemap";

export const revalidate = 3600;

export function GET(): Promise<Response> {
  return articleSectionSitemap("endangered");
}
