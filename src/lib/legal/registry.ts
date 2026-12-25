import type { Locale } from "@/i18n/routing";
import type { LegalDoc, LegalGroup } from "./types";

import { terms } from "@/lib/legal/documents/terms";
import { termsOfUse } from "@/lib/legal/documents/terms-of-use";
import { acceptableUse } from "@/lib/legal/documents/acceptable-use";
import { communityGuidelines } from "@/lib/legal/documents/community-guidelines";
import { privacy } from "@/lib/legal/documents/privacy";
import { cookies } from "@/lib/legal/documents/cookies";
import { copyright } from "@/lib/legal/documents/copyright";
import { dmca } from "@/lib/legal/documents/dmca";
import { contentRemoval } from "@/lib/legal/documents/content-removal";
import { legalNotices } from "@/lib/legal/documents/legal-notices";
import { disclaimer } from "@/lib/legal/documents/disclaimer";
import { editorialPolicy } from "@/lib/legal/documents/editorial-policy";
import { aiPolicy } from "@/lib/legal/documents/ai-policy";

export const DOCUMENTS: readonly LegalDoc[] = [
  terms,
  termsOfUse,
  acceptableUse,
  communityGuidelines,
  privacy,
  cookies,
  copyright,
  dmca,
  contentRemoval,
  legalNotices,
  disclaimer,
  editorialPolicy,
  aiPolicy,
];

const BY_SLUG = new Map(DOCUMENTS.map((doc) => [doc.slug, doc]));

export function getLegalDoc(slug: string): LegalDoc | null {
  return BY_SLUG.get(slug) ?? null;
}

export function legalSlugs(): string[] {
  return DOCUMENTS.map((doc) => doc.slug);
}

export { legalPath } from "@/lib/legal/legal-paths";

export const GROUP_ORDER: readonly LegalGroup[] = [
  "agreement",
  "privacy",
  "rights",
  "conduct",
  "transparency",
];

export const GROUP_LABELS: Record<LegalGroup, Record<Locale, { title: string; description: string }>> = {
  agreement: {
    ar: {
      title: "الاتفاقية والاشتراكات",
      description: "العقد الذي يحكم علاقتك بالمنصة، وكل ما يتعلق بالدفع والاشتراك والإلغاء.",
    },
    en: {
      title: "Agreement & subscriptions",
      description: "The contract governing your relationship with the platform, and everything about payment, subscription and cancellation.",
    },
  },
  privacy: {
    ar: {
      title: "الخصوصية والبيانات",
      description: "ما نجمعه ولماذا، وكم نحتفظ به، وكيف تمارس حقوقك عليه — بما في ذلك حذفه وتنزيله.",
    },
    en: {
      title: "Privacy & data",
      description: "What we collect and why, how long we keep it, and how you exercise your rights over it — including deleting and downloading it.",
    },
  },
  rights: {
    ar: {
      title: "الحقوق والملكية",
      description: "حقوق النشر، وآلية الإبلاغ عن الانتهاك، وطلبات إزالة المحتوى.",
    },
    en: {
      title: "Rights & ownership",
      description: "Copyright, the machinery for reporting infringement, and content removal requests.",
    },
  },
  conduct: {
    ar: {
      title: "السلوك والمجتمع",
      description: "ما يُسمح به وما يُمنع على المنصة، ومعايير النقاش، وكيف تُنفَّذ القواعد.",
    },
    en: {
      title: "Conduct & community",
      description: "What is permitted and what is prohibited, the standard for discussion, and how the rules are enforced.",
    },
  },
  transparency: {
    ar: {
      title: "الشفافية والمعايير",
      description: "كيف نصنع المحتوى ونصحّحه، وأين نستخدم الذكاء الاصطناعي، وكيف نتعامل مع الإعلانات وإتاحة الوصول.",
    },
    en: {
      title: "Transparency & standards",
      description: "How the content is made and corrected, where we use AI, and how we handle advertising and accessibility.",
    },
  },
};

export function docsInGroup(group: LegalGroup): LegalDoc[] {
  return DOCUMENTS.filter((doc) => doc.group === group);
}

export function relatedDocs(doc: LegalDoc): LegalDoc[] {
  return doc.related.map((slug) => BY_SLUG.get(slug)).filter((d): d is LegalDoc => Boolean(d));
}

export function latestUpdate(): string {
  return DOCUMENTS.reduce((latest, doc) => (doc.updated > latest ? doc.updated : latest), "");
}
