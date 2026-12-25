import type { ReactNode } from "react";
import { ArticleGuard, type DetailPageProps } from "@/components/articles/article-detail-page";

export default function Layout(props: DetailPageProps & { children: ReactNode }) {
  return <ArticleGuard kind="endangered" {...props} />;
}
