import type { Locale } from "@/i18n/routing";
import type { LegalEmailKey } from "./entity";

export type LegalBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  | { kind: "definitions"; items: { term: string; text: string }[] }
  | { kind: "note"; tone?: "info" | "warning"; title?: string; text: string }
  | { kind: "contact"; email: LegalEmailKey; label: string; note?: string };

export type LegalSubsection = {
  id: string;
  heading: string;
  blocks: LegalBlock[];
};

export type LegalSection = {
  id: string;
  heading: string;
  blocks: LegalBlock[];
  subsections?: LegalSubsection[];
};

export type LegalDocContent = {
  title: string;
  short: string;
  summary: string;
  keywords: string[];
  sections: LegalSection[];
};

export type LegalGroup =
  | "agreement"
  | "privacy"
  | "conduct"
  | "rights"
  | "transparency";

export type LegalDoc = {
  slug: string;
  group: LegalGroup;
  updated: string;
  related: string[];
  content: Record<Locale, LegalDocContent>;
};
