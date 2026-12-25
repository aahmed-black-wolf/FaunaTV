import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

const AI_AND_SEARCH_AGENTS = [
  "Googlebot",
  "Googlebot-Image",
  "Mediapartners-Google",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  "Bingbot",
  "DuckDuckBot",
  "YandexBot",
  "Applebot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Amazonbot",
  "Bytespider",
  "cohere-ai",
  "DuckAssistBot",
  "MistralAI-User",
];

const DISALLOWED = ["/studio", "/api"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOWED },
      { userAgent: AI_AND_SEARCH_AGENTS, allow: "/", disallow: DISALLOWED },
    ],
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/blog/sitemap.xml`,
      `${SITE_URL}/animals/sitemap.xml`,
      `${SITE_URL}/compare/sitemap.xml`,
      `${SITE_URL}/events/sitemap.xml`,
      `${SITE_URL}/legends/sitemap.xml`,
      `${SITE_URL}/extinct/sitemap.xml`,
      `${SITE_URL}/endangered/sitemap.xml`,
    ],
    host: SITE_URL,
  };
}
