import "server-only";
import { cache } from "react";
import type { Locale } from "@/i18n/routing";
import { postPath, type ContentKind } from "@/lib/articles/sections";
import { formatPostDate, getPosts } from "@/lib/db/articles";
import { animalPath, comparePath, getAnimals, getComparisons } from "@/lib/db/knowledge";
import type { HomeShelf, HomeShelfItem } from "./shelf";

/** One lead story and the reading list beside it. */
const ROW_SIZE = 6;
const MIN_CARDS = 3;

type LibraryRow = { path: string; ar: [title: string, sub: string]; en: [title: string, sub: string] };

const ROWS = {
  article: {
    path: "/blog",
    ar: ["المقالات والتحقيقات", "مقالات طويلة عن سلوك الحيوان والبيئة والحفاظ"],
    en: ["Articles & Investigations", "Long-form pieces on behaviour, ecology and conservation"],
  },
  legend: {
    path: "/legends",
    ar: ["تحقيقات الواحد من نوعه", "حيوانات بعينها عُرفت بالاسم ووُثّقت حياتها"],
    en: ["One-of-One Investigations", "Named individual animals whose lives were documented"],
  },
  animals: {
    path: "/animals",
    ar: ["موسوعة الحيوانات", "ملفات الأنواع: التصنيف والموطن والسلوك وحالة الحفظ"],
    en: ["Animal Encyclopedia", "Species profiles: taxonomy, habitat, behaviour, conservation"],
  },
  compare: {
    path: "/compare",
    ar: ["المقارنات", "مواجهات مباشرة بين نوعين، الأرقام جنبًا إلى جنب"],
    en: ["Comparisons", "Head-to-head species matchups, numbers side by side"],
  },
  event: {
    path: "/events",
    ar: ["أحداث الحياة البرية", "أحداث موثقة بتواريخها ومواقعها"],
    en: ["Wildlife Events", "Documented events with dates and places"],
  },
  endangered: {
    path: "/endangered",
    ar: ["مهددة بالانقراض", "أنواع على الحافة وما يجري لحمايتها"],
    en: ["Endangered", "Species on the edge, and the fight to save them"],
  },
  extinct: {
    path: "/extinct",
    ar: ["منقرضة", "أنواع اختفت من الأرض: متى وكيف ولماذا"],
    en: ["Extinct", "Species lost from Earth: when, how and why"],
  },
} satisfies Record<string, LibraryRow>;

type LibraryKey = keyof typeof ROWS;

const SHELF_PREFIX = "library-";

function libraryKey(shelfId: string): LibraryKey | null {
  if (!shelfId.startsWith(SHELF_PREFIX)) return null;
  const key = shelfId.slice(SHELF_PREFIX.length);
  return Object.hasOwn(ROWS, key) ? (key as LibraryKey) : null;
}

const readRow = cache(async (locale: Locale, key: LibraryKey): Promise<HomeShelfItem[]> => {
  if (key === "animals") {
    const { animals } = await getAnimals(locale, { page: 1, pageSize: ROW_SIZE });
    return animals.map((animal) => ({
      id: animal.id,
      href: animalPath(locale, animal.translated_slug),
      title: animal.common_name,
      meta: animal.scientific_name ?? "",
      text: animal.summary,
      image: animal.media?.public_url ?? null,
      alt: animal.image_alt ?? undefined,
    }));
  }
  if (key === "compare") {
    const { comparisons } = await getComparisons(locale, { page: 1, pageSize: ROW_SIZE });
    return comparisons.map((comparison) => ({
      id: comparison.id,
      href: comparePath(locale, comparison.translated_slug),
      title: comparison.title,
      meta: "",
      text: comparison.summary,
      image: comparison.media?.public_url ?? null,
      alt: comparison.image_alt ?? undefined,
    }));
  }
  const { posts } = await getPosts(locale, 1, ROW_SIZE, key satisfies ContentKind);
  return posts.map((post) => ({
    id: post.id,
    href: postPath(locale, post.content_kind, post.slug),
    title: post.title,
    meta: post.published_at ? formatPostDate(post.published_at, locale) : "",
    text: post.excerpt,
    image: post.media?.public_url ?? null,
    alt: post.featured_image_alt ?? undefined,
  }));
});

/** Null when the id is not a library row. */
export async function getLibraryItems(
  locale: Locale,
  shelfId: string
): Promise<HomeShelfItem[] | null> {
  const key = libraryKey(shelfId);
  return key && readRow(locale, key);
}

/** The rows worth a tab, with their cards. A row that cannot be read is left out. */
export async function getLibraryRows(
  locale: Locale
): Promise<{ shelf: HomeShelf; items: HomeShelfItem[] }[]> {
  const keys = Object.keys(ROWS) as LibraryKey[];
  const results = await Promise.allSettled(keys.map((key) => readRow(locale, key)));

  return keys.flatMap((key, index) => {
    const result = results[index];
    if (result.status === "rejected") {
      console.error(`[home] library row ${key} unavailable`, result.reason);
      return [];
    }
    if (result.value.length < MIN_CARDS) return [];
    const [title, subtitle] = ROWS[key][locale];
    return {
      shelf: {
        id: `${SHELF_PREFIX}${key}`,
        title,
        subtitle,
        layout: "magazine",
        order: "fixed",
        count: result.value.length,
        more: { href: ROWS[key].path, label: locale === "ar" ? "كل القسم" : "See the whole section" },
      },
      items: result.value,
    };
  });
}
