import NextLink from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { withLocale } from "@/i18n/href";
import { getLegalDoc, legalPath } from "@/lib/legal/registry";
import {
  LEGAL_EMAILS,
  JURISDICTION,
  RESPONSE_TIMES,
  operatorName,
  type LegalEmailKey,
} from "@/lib/legal/entity";

const TOKEN = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\{\{([a-zA-Z]+)\}\}|\*\*([^*]+)\*\*/g;

function isEmailKey(key: string): key is LegalEmailKey {
  return key in LEGAL_EMAILS;
}

const LINK_CLASS =
  "font-medium text-accent-gold underline decoration-accent-gold/35 underline-offset-4 transition-colors duration-300 hover:decoration-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

function resolveToken(
  match: RegExpExecArray,
  locale: Locale,
  key: number
): ReactNode {
  const [source, docSlug, docLabel, varName, boldText] = match;

  if (docSlug) {
    const target = getLegalDoc(docSlug);
    if (!target) return <span key={key}>{docLabel ?? docSlug}</span>;
    return (
      <NextLink key={key} href={withLocale(legalPath(docSlug), locale)} className={LINK_CLASS}>
        {docLabel ?? target.content[locale].short}
      </NextLink>
    );
  }

  if (varName) {
    if (isEmailKey(varName)) {
      const address = LEGAL_EMAILS[varName];
      return (
        <NextLink key={key} href={`mailto:${address}`} className={LINK_CLASS} dir="ltr">
          {address}
        </NextLink>
      );
    }
    if (varName === "operator") return <span key={key}>{operatorName(locale)}</span>;
    if (varName === "country") return <span key={key}>{JURISDICTION.country[locale]}</span>;
    if (varName === "courts") return <span key={key}>{JURISDICTION.courts[locale]}</span>;

    if (varName === "supportTime") return <span key={key}>{RESPONSE_TIMES.support[locale]}</span>;
    if (varName === "legalTime") return <span key={key}>{RESPONSE_TIMES.legal[locale]}</span>;
    if (varName === "privacyTime") return <span key={key}>{RESPONSE_TIMES.privacy[locale]}</span>;

    return <span key={key}>{source}</span>;
  }

  if (boldText) {
    return (
      <strong key={key} className="font-bold text-foreground">
        {boldText}
      </strong>
    );
  }

  return <span key={key}>{source}</span>;
}

export function renderRichText(text: string, locale: Locale): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let key = 0;

  TOKEN.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    nodes.push(resolveToken(match, locale, key++));
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export function RichText({ text, locale }: { text: string; locale: Locale }) {
  return <>{renderRichText(text, locale)}</>;
}
