import {
  ArticleListingPage,
  articleListingMetadata,
  type ListingPageProps,
} from "@/components/articles/article-listing-page";

export const revalidate = 0;

export const generateMetadata = (props: ListingPageProps) => articleListingMetadata("legend", props);

export default function Page(props: ListingPageProps) {
  return <ArticleListingPage kind="legend" {...props} />;
}
