import type { Locale } from "@/i18n/routing";
import { localizedPath } from "@/lib/seo/site";

/** The site sections whose pages are rows of `blog_articles`, told apart by `content_kind`. */
export const ARTICLE_SECTIONS = {
  article: {
    path: "/blog",
    eyebrow: "blog.eyebrow",
    title: "blog.title",
    lede: "blog.lede",
    empty: "blog.empty",
    back: "blog.backToBlog",
  },
  event: {
    path: "/events",
    eyebrow: "knowledge.eventsEyebrow",
    title: "knowledge.eventsTitle",
    lede: "knowledge.eventsLede",
    empty: "knowledge.eventsEmpty",
    back: "knowledge.eventsTitle",
  },
  legend: {
    path: "/legends",
    eyebrow: "knowledge.legendsEyebrow",
    title: "knowledge.legendsTitle",
    lede: "knowledge.legendsLede",
    empty: "knowledge.legendsEmpty",
    back: "knowledge.legendsTitle",
  },
  extinct: {
    path: "/extinct",
    eyebrow: "knowledge.extinctEyebrow",
    title: "knowledge.extinctTitle",
    lede: "knowledge.extinctLede",
    empty: "knowledge.extinctEmpty",
    back: "knowledge.extinctTitle",
  },
  endangered: {
    path: "/endangered",
    eyebrow: "knowledge.endangeredEyebrow",
    title: "knowledge.endangeredTitle",
    lede: "knowledge.endangeredLede",
    empty: "knowledge.endangeredEmpty",
    back: "knowledge.endangeredTitle",
  },
} as const;

export type ContentKind = keyof typeof ARTICLE_SECTIONS;

export function sectionPath(locale: Locale, kind: ContentKind): string {
  return localizedPath(ARTICLE_SECTIONS[kind].path, locale);
}

export function postPath(locale: Locale, kind: ContentKind, slug: string): string {
  return `${sectionPath(locale, kind)}/${slug}`;
}

export function tagPath(locale: Locale, slug: string): string {
  return `${sectionPath(locale, "article")}/tag/${slug}`;
}
