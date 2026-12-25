import { permanentRedirect } from "next/navigation";

export default async function PremiumCollectionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  permanentRedirect(locale === "en" ? "/en" : "/");
}