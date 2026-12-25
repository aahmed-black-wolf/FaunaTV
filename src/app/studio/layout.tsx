import type { Metadata } from "next";
import { Tajawal, Readex_Pro } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import messages from "../../../messages/ar.json";
import { QueryProvider } from "@/components/providers/query-provider";
import { Toaster } from "@/components/ui/toaster";
import { SITE_URL, SOCIAL_IMAGES } from "@/lib/seo/site";
import "@/app/globals.css";

const tajawal = Tajawal({
  variable: "--font-heading",
  subsets: ["arabic", "latin"],
  weight: ["700", "800", "900"],
});

const readexPro = Readex_Pro({
  variable: "--font-body",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "الاستوديو", template: "%s | الاستوديو" },
  robots: { index: false, follow: false, nocache: true },
  openGraph: { images: SOCIAL_IMAGES },
  twitter: { card: "summary_large_image", images: SOCIAL_IMAGES },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${readexPro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans">
        <QueryProvider>
          <NextIntlClientProvider locale="ar" timeZone="Africa/Cairo" messages={{ common: messages.common }}>
            {children}
          </NextIntlClientProvider>
        </QueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
