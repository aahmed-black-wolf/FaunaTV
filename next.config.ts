import type { NextConfig } from "next"; import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare"; initOpenNextCloudflareForDev();

/**
 * The language served from unprefixed URLs. Deliberately a literal rather than
 * an import from lib/seo/site.ts: that module asserts NEXT_PUBLIC_SITE_URL is
 * present in production, and next.config.ts is evaluated early enough that
 * making the whole build depend on that assertion buys nothing.
 * Keep in sync with DEFAULT_LANG there.
 */
const DEFAULT_LANG = "ar";

const isDev = process.env.NODE_ENV === "development";

/** The one Supabase project this app talks to — storage, auth and Postgres. */
const SUPABASE_ORIGIN = "https://gkxcuxdzlgabirqdfnbt.supabase.co";

/**
 * Google AdSense. The loader in app/[lang]/layout.tsx is only the entry point:
 * it pulls further scripts from the googleads/googlesyndication origins, beacons
 * ad-quality signals to the adtrafficquality hosts over XHR, and renders each ad
 * unit inside a cross-origin iframe. All three need their own directive, so the
 * origins are grouped here per usage rather than repeated inline.
 */
/*
 * Wildcards, not a list of hostnames. The loader picks its hosts at runtime and
 * the set changes without notice: the named list here missed
 * `ep2.adtrafficquality.google/sodar/sodar2.js` — AdSense's ad-traffic-quality
 * (anti-fraud) script — so the browser refused it on every page and the
 * loader failed with "Uncaught (in promise) undefined". Google's own review
 * renderer logged exactly that error on the homepage on every visit.
 * These are the domains Google's AdSense CSP guidance lists.
 */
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

/** Cloudflare Web Analytics beacon, injected by the CDN in front of the site. */
const CLOUDFLARE_SCRIPT_ORIGINS = "https://static.cloudflareinsights.com";
const CLOUDFLARE_CONNECT_ORIGINS = "https://cloudflareinsights.com";

/*
 * Who may show this site inside a frame.
 *
 * It was `'none'`, plus `X-Frame-Options: DENY`. AdSense's own tools — the
 * site and Auto-ads previews in the AdSense dashboard — display the publisher's
 * page inside a frame on a Google domain, so they were refused outright.
 * Google domains only: every other site is still blocked, so the clickjacking
 * protection those headers were there for is unchanged for everyone else.
 */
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

/**
 * Content Security Policy.
 *
 * `script-src` lists two third parties: the Google AdSense loader and GA4's
 * gtag.js. The in-house analytics stay first-party — rows written straight to
 * Supabase over XHR (lib/analytics/track.ts) — and web-vitals ships inside the
 * bundle. The
 * Supabase origin and cdn.jsdelivr.net that used to sit here were never serving
 * a script — Supabase is an XHR target and belongs in `connect-src`, and
 * nothing on the site has ever loaded from jsdelivr.
 *
 * `'unsafe-eval'` is development-only: React uses eval there to rebuild
 * server-side error stacks in the browser, and neither React nor Next needs it
 * in production.
 *
 * `'unsafe-inline'` remains in `script-src` and is the one weakness left. Next
 * streams the App Router's RSC payload as ~11 inline
 * `self.__next_f.push(...)` blocks per page whose contents change with the
 * page's own data. Hashes are impractical against content that changes, and
 * Subresource Integrity only covers external files. The only real alternative
 * is a per-request nonce, which the Next.js docs are explicit costs you static
 * rendering and ISR across the whole site.
 *
 * `style-src` keeps `'unsafe-inline'` deliberately: the app sets `style={{…}}`
 * attributes throughout (aspect ratios, world tints, animation delays), and
 * those are inline styles no nonce can cover.
 *
 * `img-src` stays open to `https:` on purpose — legend artwork is admin-
 * supplied and can point at any host; narrowing it would break existing rows.
 * It carries no weight in the Observatory score.
 */
/**
 * Google Analytics 4 (gtag.js), loaded in app/[lang]/layout.tsx. The loader
 * comes from googletagmanager.com and hits go to the regional
 * *.google-analytics.com collectors. Neither was allowlisted, so the browser
 * refused the loader and not one page view was ever recorded.
 */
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
  // ws: is the dev server's hot-reload socket.
  `connect-src 'self' ${SUPABASE_ORIGIN} ${ADSENSE_CONNECT_ORIGINS} ${GA_CONNECT_ORIGINS} ${CLOUDFLARE_CONNECT_ORIGINS}${isDev ? " ws:" : ""}`,
  // The hero background clips are same-origin files under /videos, but a
  // documentary can now be a direct .mp4/.webm/.m3u8 on any host an editor
  // pastes (see lib/videoSource.ts), and blob: covers media the browser
  // assembles itself. Same reasoning as `img-src` above: the URL is
  // admin-supplied and cannot be enumerated in advance.
  "media-src 'self' blob: https:",
  // Must be explicit: with no frame-src, CSP falls back to `default-src
  // 'self'`, which refuses every cross-origin frame — Chrome then replaces the
  // player with its "This content is blocked" page.
  //
  // Open to `https:` rather than an allowlist, and this is a deliberate
  // trade. The archive embeds films from whatever platform holds them —
  // YouTube, Vimeo, Dailymotion, Facebook, archive.org, a video CDN, a
  // platform that does not exist yet — and a named list means an editor
  // pastes a valid link, saves it without error, and then finds a blocked
  // grey box on the live page with nothing in the admin panel explaining why.
  // That failure is silent, remote from its cause, and needs a developer and
  // a deploy to fix.
  //
  // What it costs: an injected iframe could load an arbitrary https origin.
  // The exposure is small and bounded — only authenticated admins can write a
  // video row, `script-src` stays closed so injected markup has no way in,
  // the site renders no user-supplied HTML, and `frame-ancestors` still
  // stops this site being framed by anyone but Google's AdSense tools. Narrow this back to a list
  // if the set of platforms ever stops growing.
  //
  // The AdSense origins remain named for the record; `https:` already covers
  // them.
  `frame-src 'self' https: ${ADSENSE_FRAME_ORIGINS}`,
  // Explicit rather than inherited from default-src: the site embeds no
  // plugins, and an unset object-src is scored as a gap in its own right.
  "object-src 'none'",
  // Stops injected markup from repointing every relative URL on the page.
  "base-uri 'self'",
  `form-action 'self'`,
  // Replaces X-Frame-Options, which cannot express an allowlist — see
  // FRAME_ANCESTORS above.
  `frame-ancestors ${FRAME_ANCESTORS}`,
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  /**
   * No `productionBrowserSourceMaps`. Source maps roughly double the size of
   * every downloaded chunk and are only useful while debugging in DevTools.
   * In production they cost bytes, a slower parse and more of the server's
   * bandwidth for zero user-facing value.
   */
  experimental: {
    // Enables app/global-not-found.tsx. Required because the root layout sits
    // under a dynamic segment (app/[lang]/layout.tsx), which is one of the two
    // structures the Next.js docs name for this flag — without it, 404s render
    // a bare shell with no <html lang>, no styling and no way back into the
    // site. Still experimental in 16.2; if it is ever dropped, deleting this
    // flag and global-not-found.tsx restores that bare shell, nothing worse.
    globalNotFound: true,
  },

  images: {
    /**
     * No image goes through /_next/image.
     *
     * The Vercel project exhausted its 5,000 image
     * transformations, and the optimizer's response to that is not a graceful
     * fallback: a source it has never transformed before answers
     *
     *   HTTP 402  x-vercel-error: OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED
     *
     * with a text/plain body where the browser expected image bytes, so the
     * image renders as a broken box. Artwork uploaded BEFORE the quota ran out
     * kept working only because its variants were already in Vercel's cache —
     * and those were already being served `x-vercel-cache: STALE`, i.e. past
     * their TTL and unrevalidatable, so they would have failed too as they aged
     * out. Newly uploaded artwork breaks immediately, which is how this
     * surfaced.
     *
     * Why the quota went so fast, for whoever revisits this: Vercel counts
     * every unique (source, width, quality) triple as its own transformation.
     * The homepage alone carries 173 <Image> elements and ~15 srcset widths
     * each — over 2,700 distinct optimizer URLs in one document — and the
     * ambient layer requests the same artwork a second time at quality 30.
     *
     * The interim fix was `unoptimized: true`, which sent every original to the
     * browser at full size — ~180 uploads on the homepage, some of them 2000px
     * PNGs near 1MB. The decoded-bitmap memory of all that is what froze and
     * then crashed phones on a fast scroll.
     *
     * So Vercel's optimizer stays out of the path, and Supabase resizes
     * instead: a custom loader (lib/imageLoader.ts) rewrites Storage URLs to
     * Supabase's transformation endpoint, which bills per distinct source image
     * rather than per width. Sources it cannot resize are marked `unoptimized`
     * at the call site (lib/imageSource.ts). With a custom loader
     * `remotePatterns` is not enforced; it is kept current so the default
     * loader could be restored without surprises.
     */
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    // Every width here becomes one srcset candidate on every <img>, and the
    // homepage carries ~200 of them, so the list is kept short: enough steps
    // for a 168–460px card at 1x–3x and a full-bleed hero. No 3840 —
    // Supabase caps a transformation at 2500px wide anyway.
    imageSizes: [256, 384],
    deviceSizes: [640, 828, 1080, 1920],

    // Next.js 16 requires every `quality` used in the app to be allowlisted.
    // 30 is the deliberately low-fidelity source behind the ambient layer,
    // which is upscaled and dimmed to ~19% opacity — detail there is wasted
    // bytes. 75 remains the default for real artwork.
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
      /**
       * Blog artwork from the KC Partners CMS (@kc-cms/blog).
       *
       * Article thumbnails, author avatars and OG images are uploaded into the
       * CMS, which stores them in a Cloudflare R2 bucket and serves them from
       * one of two places depending on how the project is configured:
       *
       *   pub-<hash>.r2.dev — the bucket's own public development URL, which
       *                       is what an unconfigured bucket hands out and is
       *                       therefore what a fresh project emits
       *   cdn.bunzy.io      — the custom domain in front of the same bucket
       *
       * Both are listed because either can appear in a `thumbnailUrl` and a
       * hostname that is not listed is not a broken image — next/image refuses
       * the URL outright and the whole page 500s.
       *
       * No `pathname` constraint: the object keys are the CMS's to choose and
       * have no stable prefix, unlike the Supabase storage paths above.
       */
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

  /**
   * Arabic is the default language and keeps the unprefixed URLs that every
   * canonical tag, the sitemap and every already-shared link point at. All
   * pages now live under app/[lang]/ (the arrangement the Next.js i18n guide
   * prescribes, and the only way the root layout can put a real `lang`/`dir`
   * on <html>), so an unprefixed request is rewritten onto the `ar` tree
   * internally. The address bar never changes.
   *
   * `afterFiles` specifically: it runs after real files and static routes
   * (/robots.txt, /sitemap.xml, /icon.png, /api/*, /super-admin) but BEFORE
   * dynamic routes. That ordering is load-bearing — in `fallback` this would
   * run too late and `/login` would first match the one-segment `/[lang]`
   * route with lang="login" and 404.
   */
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: `/${DEFAULT_LANG}` },
        {
          // Everything except an existing language prefix and the route trees
          // that live outside app/[lang]. `en$|en/` rather than a bare `en`
          // so a legitimate path like /english-stuff is still rewritten.
          //
          // Deliberately does NOT exclude file-looking paths. Excluding them
          // sounds like an optimisation — keep /favicon.ico out of the React
          // tree — but it does the opposite: an excluded path matches no route
          // at all and Next answers it from its bare error shell, which pulls
          // the whole client bundle (~267KB) instead of the ~15KB branded 404
          // this tree renders. Real files (/robots.txt, /icon.png, /videos/*)
          // never reach this rule anyway; `afterFiles` runs after the
          // filesystem, which is what makes the broad pattern safe.
          source:
            "/:path((?!en$|en/|ar$|ar/|api/|super-admin$|super-admin/|_next/).*)",
          destination: `/${DEFAULT_LANG}/:path`,
        },
      ],
      fallback: [],
    };
  },

  /**
   * `/ar/...` renders identical content to the unprefixed URL, so leaving it
   * reachable published a second, crawlable copy of the entire Arabic site.
   * A permanent redirect folds any link or index entry back onto the
   * canonical URL instead.
   */
  async redirects() {
    return [
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },

      /**
       * Withdrawn legal documents.
       *
       * `premium-subscription-scope` and `refunds` both described a paid
       * subscription that no longer exists (see lib/legal/registry.ts and
       * Terms §5). They were removed from the registry, which would otherwise
       * leave two already-indexed URLs answering 404 — and a 404 tells Search
       * Console the page was lost rather than superseded. A permanent redirect
       * onto the Terms consolidates the old URLs into the clause that replaced
       * them, so the link equity transfers and the coverage report stays clean.
       *
       * Both language trees are listed because the /en prefix is a real URL
       * segment here, not a locale Next resolves on its own.
       */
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
      // Legacy singular/old-section URLs still indexed (Search Console 404s):
      // fold them onto the nearest live section instead of answering 404.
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
      /**
       * The site emblem, built by scripts/assets/build-logo-variants.mjs and
       * drawn by components/ui/Logo.tsx in the hero, the header, the footer,
       * the search overlay and every brand divider — so on every page, several
       * times.
       *
       * Files under /public are not content-hashed the way /_next/static is,
       * so they are served with a short lifetime and revalidated: a
       * conditional request per variant per navigation, each a full round trip
       * to the origin before the browser is told the bytes it already holds
       * are still good. For a mark that changes perhaps once in the life of
       * the brand, that is the entire cost with none of the benefit.
       *
       * A week of freshness, then a month in which a stale copy is served
       * immediately while a fresh one is fetched in the background. Not
       * `immutable`: these names carry a width, not a content hash, so
       * replacing the artwork under the same name has to remain possible.
       * After such a replacement, readers who already hold a copy see the old
       * mark for up to a week — acceptable for the emblem, and avoidable by
       * bumping the filename if a change ever has to land immediately.
       *
       * The entry must come before the catch-all below: the first matching
       * `source` wins per header key, and both set no overlapping keys, but
       * ordering it first keeps that independent of future edits.
       */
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
            // Two years, covering subdomains, and flagged for the preload
            // list. `preload` is only a declaration of intent — the domain
            // still has to be submitted at hstspreload.org — but do not submit
            // until every subdomain of faunatv.com is genuinely HTTPS-only:
            // removal from the preload list takes months to propagate.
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

export default nextConfig;
