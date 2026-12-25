import type { LegendCategory, VideoType } from "@/types/database";
import type { Locale } from "./routing";

type Labels = Record<Locale, string>;

const CATEGORIES: Record<LegendCategory, Labels> = {
  predators: { ar: "الشخصيات الأسطورية", en: "Legendary Characters" },
  survival: { ar: "قصص النجاة", en: "Survival Stories" },
  ocean: { ar: "أعماق المحيط", en: "Ocean Depths" },
  battles: { ar: "معارك الحياة البرية", en: "Battles of the Wild" },
};

/** Keyed by the Arabic value the database stores. */
const VIDEO_TYPES: Record<VideoType, Labels> = {
  وثائقي: { ar: "وثائقي", en: "Documentary" },
  معركة: { ar: "معركة", en: "Battle" },
  صيد: { ar: "صيد", en: "Hunt" },
  قصة: { ar: "قصة", en: "Story" },
  مقطع: { ar: "مقطع", en: "Clip" },
};

export function categoryLabel(locale: Locale, category: string): string {
  return CATEGORIES[category as LegendCategory]?.[locale] ?? category;
}

export function videoTypeLabel(locale: Locale, videoType: string): string {
  return VIDEO_TYPES[videoType as VideoType]?.[locale] ?? videoType;
}

const ANIMAL_GROUPS: Record<string, { singular: Labels; plural: Labels }> = {
  mammal: { singular: { ar: "ثديي", en: "Mammal" }, plural: { ar: "الثدييات", en: "Mammals" } },
  "marine mammal": {
    singular: { ar: "ثديي بحري", en: "Marine mammal" },
    plural: { ar: "الثدييات البحرية", en: "Marine mammals" },
  },
  bird: { singular: { ar: "طائر", en: "Bird" }, plural: { ar: "الطيور", en: "Birds" } },
  reptile: { singular: { ar: "زاحف", en: "Reptile" }, plural: { ar: "الزواحف", en: "Reptiles" } },
  amphibian: { singular: { ar: "برمائي", en: "Amphibian" }, plural: { ar: "البرمائيات", en: "Amphibians" } },
  fish: { singular: { ar: "سمكة", en: "Fish" }, plural: { ar: "الأسماك", en: "Fish" } },
  invertebrate: {
    singular: { ar: "لافقاري", en: "Invertebrate" },
    plural: { ar: "اللافقاريات", en: "Invertebrates" },
  },
  insect: { singular: { ar: "حشرة", en: "Insect" }, plural: { ar: "الحشرات", en: "Insects" } },
};

function humanise(key: string): string {
  const spaced = key.replace(/[_-]+/g, " ").trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export function animalGroupLabel(group: string, locale: Locale): string {
  const entry = ANIMAL_GROUPS[group.trim().toLowerCase()];
  if (entry) return entry.plural[locale];
  return locale === "ar" ? "مجموعات أخرى" : humanise(group);
}

export const IUCN_ORDER = ["EX", "EW", "CR", "EN", "VU", "NT", "LC", "DD", "NE"] as const;
export type IucnCode = (typeof IUCN_ORDER)[number];

const IUCN: Record<IucnCode, { name: Labels }> = {
  EX: { name: { ar: "منقرض", en: "Extinct" } },
  EW: { name: { ar: "منقرض في البرية", en: "Extinct in the Wild" } },
  CR: { name: { ar: "مهدد بالانقراض بشدة", en: "Critically Endangered" } },
  EN: { name: { ar: "مهدد بالانقراض", en: "Endangered" } },
  VU: { name: { ar: "معرّض للخطر", en: "Vulnerable" } },
  NT: { name: { ar: "قريب من التهديد", en: "Near Threatened" } },
  LC: { name: { ar: "غير مهدد", en: "Least Concern" } },
  DD: { name: { ar: "بيانات غير كافية", en: "Data Deficient" } },
  NE: { name: { ar: "غير مُقيَّم", en: "Not Evaluated" } },
};

export function isIucnCode(code: string | null | undefined): code is IucnCode {
  return Boolean(code && code.toUpperCase() in IUCN);
}

export function iucnLabel(code: string, locale: Locale): string {
  const key = code.toUpperCase();
  return isIucnCode(key) ? IUCN[key].name[locale] : locale === "ar" ? "غير مُقيَّم" : "Not evaluated";
}

export function iucnTooltip(code: string, locale: Locale): string {
  const key = code.toUpperCase();
  return locale === "ar"
    ? `${iucnLabel(key, locale)} — تصنيف القائمة الحمراء للاتحاد الدولي لحفظ الطبيعة (${key})`
    : `${iucnLabel(key, locale)} — IUCN Red List category (${key})`;
}

export const UNITS: Record<"kg" | "cm" | "kmh" | "psi" | "years", Labels> = {
  kg: { ar: "كغ", en: "kg" },
  cm: { ar: "سم", en: "cm" },
  kmh: { ar: "كم/س", en: "km/h" },
  psi: { ar: "رطل/بوصة²", en: "PSI" },
  years: { ar: "سنة", en: "years" },
};

export function readingTime(minutes: number, locale: Locale): string {
  if (locale === "en") return `${minutes} min read`;
  if (minutes === 1) return "دقيقة قراءة";
  if (minutes === 2) return "دقيقتان قراءة";
  if (minutes >= 3 && minutes <= 10) return `${minutes} دقائق قراءة`;
  return `${minutes} دقيقة قراءة`;
}
