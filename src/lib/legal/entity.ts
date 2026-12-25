import type { Locale } from "@/i18n/routing";

export const LEGAL_EMAILS = {
  legal: "legal@faunatv.com",
  copyright: "copyright@faunatv.com",
  support: "support@faunatv.com",
  privacy: "privacy@faunatv.com",
  security: "security@faunatv.com",
  contact: "contact@faunatv.com",
  billing: "billing@faunatv.com",
  ads: "ads@faunatv.com",
  business: "business@faunatv.com",
  partners: "partners@faunatv.com",
  press: "press@faunatv.com",
  feedback: "feedback@faunatv.com",
} as const;

export type LegalEmailKey = keyof typeof LEGAL_EMAILS;

export const CONTACT = {
  city: { ar: "الإسكندرية", en: "Alexandria" },
  country: { ar: "جمهورية مصر العربية", en: "Egypt" },
  address: { ar: "الإسكندرية، جمهورية مصر العربية", en: "Alexandria, Egypt" },
  email: LEGAL_EMAILS.contact,
} as const;

export const RESPONSE_TIMES = {
  support: { ar: "من 24 إلى 48 ساعة عمل", en: "24–48 business hours" },
  legal: { ar: "من 2 إلى 5 أيام عمل", en: "2–5 business days" },
  privacy: { ar: "خلال 30 يومًا", en: "within 30 days" },
} as const;

export const OPERATOR = {
  legalName: null as string | null,
  registration: null as string | null,
  address: null as string | null,
  descriptive: {
    ar: "الجهة المشغّلة لموقع faunatv.com",
    en: "the operator of faunatv.com",
  },
} as const;

export const JURISDICTION = {
  country: { ar: "جمهورية مصر العربية", en: "the Arab Republic of Egypt" },
  courts: { ar: "المحاكم المختصة في القاهرة", en: "the competent courts of Cairo" },
} as const;

export function operatorName(locale: Locale): string {
  return OPERATOR.legalName ?? OPERATOR.descriptive[locale];
}

export function formatLegalDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-ca-gregory" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
