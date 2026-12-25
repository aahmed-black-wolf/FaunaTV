import { translatorFor } from "@/i18n/translator";
import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/not-found-view";
import { SITE_NAME } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: { absolute: `${translatorFor("ar")("notFound.title")} | ${SITE_NAME.ar}` },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundView />;
}
