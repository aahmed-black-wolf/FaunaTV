import { legalPath } from "@/lib/legal/legal-paths";
import type { Locale } from "@/i18n/routing";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, LOCALES, localizedUrl } from "./site";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function websiteId(locale: Locale): string {
  return locale === "en" ? `${SITE_URL}/en#website` : `${SITE_URL}/#website`;
}

export function sameAs(): string[] {
  const raw = process.env.NEXT_PUBLIC_SITE_SAME_AS;
  if (!raw) return [];

  const urls: string[] = [];
  for (const candidate of raw.split(",")) {
    const trimmed = candidate.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        urls.push(parsed.toString());
      }
    } catch {
    }
  }
  return [...new Set(urls)];
}

export const KNOWLEDGE_SECTIONS = [
  {
    path: "/animals",
    name: { ar: "موسوعة الحيوانات", en: "Animal encyclopedia" },
    summary: {
      ar: "ملفات الأنواع: الاسم العلمي والتصنيف والقياسات والموطن والغذاء والسلوك وحالة الحفظ.",
      en: "Species profiles: scientific name, taxonomy, measurements, habitat, diet, behaviour and conservation status.",
    },
  },
  {
    path: "/legends",
    name: { ar: "أساطير البرية", en: "Wildlife legends" },
    summary: {
      ar: "سير حيوانات بعينها عُرفت بالاسم ووُثّقت حياتها — لا ملخّصات عن الأنواع.",
      en: "Biographies of individual, named wild animals whose lives were documented — not species summaries.",
    },
  },
  {
    path: "/compare",
    name: { ar: "مقارنات الحيوانات", en: "Animal comparisons" },
    summary: {
      ar: "مقارنات مباشرة بين نوعين: الفروق الجوهرية وأوجه الشبه والأرقام جنبًا إلى جنب.",
      en: "Head-to-head comparisons of two species: key differences, similarities and the numbers side by side.",
    },
  },
  {
    path: "/events",
    name: { ar: "أحداث الحياة البرية", en: "Wildlife events" },
    summary: {
      ar: "أحداث موثّقة في عالم الحيوان بتواريخها ومواقعها وخطها الزمني.",
      en: "Documented events in the animal world, with their dates, locations and timelines.",
    },
  },
  {
    path: "/endangered",
    name: { ar: "حيوانات مهددة بالانقراض", en: "Endangered animals" },
    summary: {
      ar: "الأنواع المهددة: حجم التهديد وأسبابه وما يجري لحمايتها.",
      en: "Threatened species: the scale of the threat, its causes, and the work being done to counter it.",
    },
  },
  {
    path: "/extinct",
    name: { ar: "حيوانات منقرضة", en: "Extinct animals" },
    summary: {
      ar: "أنواع اختفت من الأرض: متى انقرضت وكيف ولماذا.",
      en: "Species lost from the Earth: when they went extinct, how, and why.",
    },
  },
  {
    path: "/blog",
    name: { ar: "مقالات الحياة البرية", en: "Wildlife articles" },
    summary: {
      ar: "مقالات طويلة عن سلوك الحيوان والافتراس والبيئة والحفاظ على الأنواع.",
      en: "Long-form articles on animal behaviour, predation, ecology and conservation.",
    },
  },
] as const;

export const KNOWS_ABOUT = {
  ar: [
    "الحياة البرية",
    "الأفلام الوثائقية عن الحيوانات",
    "علم الحيوان",
    "الحيوانات المفترسة",
    "الأنواع المهددة بالانقراض",
    "الحفاظ على الحياة البرية",
    "سلوك الحيوان",
  ],
  en: [
    "Wildlife",
    "Wildlife documentaries",
    "Zoology",
    "Predators",
    "Endangered species",
    "Wildlife conservation",
    "Animal behaviour",
  ],
} as const;

export function organizationNode(locale: Locale): Record<string, unknown> {
  const other: Locale = locale === "ar" ? "en" : "ar";
  const profiles = sameAs();

  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME[locale],
    alternateName: SITE_NAME[other],
    description: SITE_DESCRIPTION[locale],
    url: SITE_URL,
    mainEntityOfPage: LOCALES.map((l) => localizedUrl("/", l)),
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/icon-512.png`,
      contentUrl: `${SITE_URL}/icon-512.png`,
      caption: SITE_NAME[locale],
    },
    image: { "@id": `${SITE_URL}/#logo` },
    availableLanguage: [...LOCALES],
    knowsLanguage: [...LOCALES],
    knowsAbout: [...KNOWS_ABOUT[locale]],
    ...(profiles.length ? { sameAs: profiles } : {}),
  };
}

export function websiteNode(locale: Locale): Record<string, unknown> {
  const other: Locale = locale === "ar" ? "en" : "ar";

  return {
    "@type": "WebSite",
    "@id": websiteId(locale),
    name: SITE_NAME[locale],
    alternateName: SITE_NAME[other],
    description: SITE_DESCRIPTION[locale],
    url: localizedUrl("/", locale),
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
    copyrightHolder: { "@id": ORGANIZATION_ID },
    ...(locale === "ar"
      ? { workTranslation: { "@id": websiteId("en") } }
      : { translationOfWork: { "@id": websiteId("ar") } }),
  };
}

export function copyrightNotice(locale: Locale): string {
  const year = new Date().getFullYear();
  return locale === "ar"
    ? `© ${year} ${SITE_NAME.ar}. جميع الحقوق محفوظة.`
    : `© ${year} ${SITE_NAME.en}. All rights reserved.`;
}

export const LICENSE_PATH = legalPath("copyright");
export const ACQUIRE_LICENSE_PATH = `${legalPath("copyright")}#licensing`;

export function contentRights(locale: Locale): Record<string, unknown> {
  return {
    creator: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME[locale],
      url: SITE_URL,
    },
    copyrightHolder: { "@id": ORGANIZATION_ID },
    copyrightNotice: copyrightNotice(locale),
    license: localizedUrl(LICENSE_PATH, locale),
    acquireLicensePage: localizedUrl(ACQUIRE_LICENSE_PATH, locale),
  };
}

export function imageRights(options: {
  locale: Locale;
  licenseUrl?: string | null;
  sourcePage?: string | null;
  author?: string | null;
}): Record<string, unknown> {
  const licenseUrl = options.licenseUrl?.trim() || null;
  const sourcePage = options.sourcePage?.trim() || null;
  const author = options.author?.trim() || null;
  return {
    license: licenseUrl ?? localizedUrl(LICENSE_PATH, options.locale),
    acquireLicensePage:
      sourcePage ?? localizedUrl(ACQUIRE_LICENSE_PATH, options.locale),
    ...(author ? { creator: { "@type": "Person", name: author } } : {}),
  };
}

export function siteGraph(locale: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(locale), websiteNode("ar"), websiteNode("en")],
  };
}
