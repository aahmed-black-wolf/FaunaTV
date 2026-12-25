import {
  ArticleDetailPage,
  articleDetailMetadata,
  type DetailPageProps,
} from "@/components/articles/article-detail-page";

export const revalidate = 300;

/** An empty list still opts the route into on-demand static caching. */
export function generateStaticParams() {
  return [];
}

export const generateMetadata = (props: DetailPageProps) => articleDetailMetadata("endangered", props);

export default function Page(props: DetailPageProps) {
  return <ArticleDetailPage kind="endangered" {...props} />;
}
