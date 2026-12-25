import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { PageTransition } from "@/components/layout/page-transition";
import { NextIntlClientProvider } from "next-intl";
import { clientMessages } from "@/i18n/client-messages";
import { getMessages } from "next-intl/server";
import { LocalePreferenceRedirect } from "@/components/layout/locale-preference-redirect";
import { SiteJsonLd } from "@/components/seo/site-json-ld";
import { ErrorTracker } from "@/components/analytics/error-tracker";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { QueryProvider } from "@/components/providers/query-provider";
import { SiteBackground } from "@/components/layout/site-background";
import { FONT_VARIABLES } from "@/lib/fonts";
import { directionOf } from "@/i18n/direction";
import { resolveLocale } from "@/i18n/resolve-locale";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  LOCALES,
  localizedUrl,
  DEFAULT_SOCIAL_IMAGE,
} from "@/lib/seo/site";
import "@/app/globals.css";

const SUPABASE_ORIGIN: string | null = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").origin;
  } catch {
    return null;
  }
})();

const ADSENSE_CLIENT = "ca-pub-7122533733437182";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const title = `${SITE_NAME[locale]} | ${SITE_TAGLINE[locale]}`;
  const description = SITE_DESCRIPTION[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${SITE_NAME[locale]}` },
    description,
    applicationName: SITE_NAME[locale],
    keywords: [...SITE_KEYWORDS[locale]],
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      title,
      description,
      siteName: SITE_NAME[locale],
      url: localizedUrl("/", locale),
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE_ALTERNATE[locale],
      images: [{ url: DEFAULT_SOCIAL_IMAGE.url, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_SOCIAL_IMAGE.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!LOCALES.includes(localeParam as (typeof LOCALES)[number])) {
    notFound();
  }
  const locale = resolveLocale(localeParam);

  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      data-scroll-behavior="smooth"
      className={`${FONT_VARIABLES} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="tiktok-developers-site-verification"
          content="xZ3oJ4wdfG75OsFKcoWLbvL7PEjM0zdw"
        />
        {SUPABASE_ORIGIN && (
          <>
            <link rel="preconnect" href={SUPABASE_ORIGIN} crossOrigin="anonymous" />
            <link rel="dns-prefetch" href={SUPABASE_ORIGIN} />
          </>
        )}

        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        {/* Consent must default to "denied" before any Google tag runs, so this stays first and inline. */}
        <script
          id="consent-mode-default-and-adsense"
          dangerouslySetInnerHTML={{
            __html: [
              `if(!/bot|google|crawl|spider|slurp|lighthouse|headless|mediapartners/i.test(navigator.userAgent))document.documentElement.classList.add('motion-ok');`,
              `window.dataLayer=window.dataLayer||[];`,
              `function gtag(){dataLayer.push(arguments);}`,
              `window.gtag=gtag;`,
              `gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500});`,
              `(function(){function load(){`,
              `var r=document.querySelector('meta[name="robots"]');`,
              `if(r&&/noindex/i.test(r.content))return;`,
              `if(/^[/](en[/])?(premium|login|register|profile|forgot-password|reset-password)([/]|$)/.test(location.pathname))return;`,
              `if(/^[/](en[/])?(legend|ocean|world|category|animals|compare)[/]./.test(location.pathname))return;`,
              `var s=document.createElement('script');`,
              `s.async=true;s.crossOrigin='anonymous';`,
              `s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}';`,
              `document.head.appendChild(s);}`,
              `if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();})();`,
            ].join(""),
          }}
        />
      </head>
      <body className="relative min-h-full flex flex-col font-sans">
        <Script
          id="ga4-loader"
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-NJD8G9NPD9"
        />
        <Script
          id="ga4-config"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `gtag('js',new Date());gtag('config','G-NJD8G9NPD9');`,
          }}
        />

        <SiteBackground />
        <SiteJsonLd locale={locale} />
        <ErrorTracker />
        <QueryProvider>
          <NextIntlClientProvider messages={clientMessages(await getMessages({ locale }))}>
            <LocalePreferenceRedirect locale={locale} />
            <PageTransition>{children}</PageTransition>
            <ConsentBanner />
          </NextIntlClientProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
