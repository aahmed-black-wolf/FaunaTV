import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const DEFAULT_LOCALE = "ar";

const isDev = process.env.NODE_ENV === "development";

const SUPABASE_ORIGIN = "https://gkxcuxdzlgabirqdfnbt.supabase.co";

const ADSENSE_SCRIPT_ORIGINS = [
  "https://*.googlesyndication.com",
  "https://*.googleadservices.com",
  "https://*.doubleclick.net",
  "https://*.adtrafficquality.google",
  "https://adservice.google.com",
  "https://www.google.com",
  "https://www.gstatic.com",
  "https://fundingchoicesmessages.google.com",
].join(" ");

const ADSENSE_CONNECT_ORIGINS = [
  "https://*.googlesyndication.com",
  "https://*.doubleclick.net",
  "https://*.adtrafficquality.google",
  "https://*.google.com",
  "https://fundingchoicesmessages.google.com",
].join(" ");

const CLOUDFLARE_SCRIPT_ORIGINS = "https://static.cloudflareinsights.com";
const CLOUDFLARE_CONNECT_ORIGINS = "https://cloudflareinsights.com";

const FRAME_ANCESTORS = [
  "'self'",
  "https://*.google.com",
  "https://*.googlesyndication.com",
  "https://*.doubleclick.net",
  "https://*.googleusercontent.com",
].join(" ");

const ADSENSE_FRAME_ORIGINS = [
  "https://googleads.g.doubleclick.net",
  "https://tpc.googlesyndication.com",
  "https://www.google.com",
  "https://ep1.adtrafficquality.google",
  "https://ep2.adtrafficquality.google",
].join(" ");

const GA_SCRIPT_ORIGINS = "https://www.googletagmanager.com";
const GA_CONNECT_ORIGINS = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
].join(" ");

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${ADSENSE_SCRIPT_ORIGINS} ${GA_SCRIPT_ORIGINS} ${CLOUDFLARE_SCRIPT_ORIGINS}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${SUPABASE_ORIGIN} ${ADSENSE_CONNECT_ORIGINS} ${GA_CONNECT_ORIGINS} ${CLOUDFLARE_CONNECT_ORIGINS}${isDev ? " ws:" : ""}`,
  "media-src 'self' blob: https:",
  `frame-src 'self' https: ${ADSENSE_FRAME_ORIGINS}`,
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self'`,
  `frame-ancestors ${FRAME_ANCESTORS}`,
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },

  images: {
    loader: "custom",
    loaderFile: "./src/lib/images/image-loader.ts",
    imageSizes: [256, 384],
    deviceSizes: [640, 828, 1080, 1920],

    qualities: [30, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gkxcuxdzlgabirqdfnbt.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        port: "",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "*.r2.dev",
        port: "",
      },
      {
        protocol: "https",
        hostname: "cdn.bunzy.io",
        port: "",
      },
      {
        protocol: "https",
        hostname: "app.bunzy.io",
        port: "",
      },
    ],
  },

  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: `/${DEFAULT_LOCALE}` },
        {
          source:
            "/:path((?!en$|en/|ar$|ar/|api/|studio$|studio/|_next/).*)",
          destination: `/${DEFAULT_LOCALE}/:path`,
        },
      ],
      fallback: [],
    };
  },

  async redirects() {
    return [
      { source: "/super-admin", destination: "/studio", permanent: true },
      { source: "/super-admin/:path*", destination: "/studio", permanent: true },

      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },

      {
        source: "/legal/premium-subscription-scope",
        destination: "/legal/terms",
        permanent: true,
      },
      {
        source: "/en/legal/premium-subscription-scope",
        destination: "/en/legal/terms",
        permanent: true,
      },
      { source: "/legal/refunds", destination: "/legal/terms", permanent: true },
      { source: "/en/legal/refunds", destination: "/en/legal/terms", permanent: true },
      { source: "/animal/:slug", destination: "/animals/:slug", permanent: true },
      { source: "/en/animal/:slug", destination: "/en/animals/:slug", permanent: true },
      { source: "/comparison/:slug", destination: "/compare/:slug", permanent: true },
      { source: "/en/comparison/:slug", destination: "/en/compare/:slug", permanent: true },
      { source: "/comparisons/:slug", destination: "/compare/:slug", permanent: true },
      { source: "/en/comparisons/:slug", destination: "/en/compare/:slug", permanent: true },
      { source: "/species/:slug", destination: "/animals/:slug", permanent: true },
      { source: "/en/species/:slug", destination: "/en/animals/:slug", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:file(icon-[^/]+\\.(?:webp|png))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: CONTENT_SECURITY_POLICY,
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
