import { permanentRedirect } from "next/navigation";

export default async function PremiumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  permanentRedirect(locale === "en" ? "/en" : "/");
}