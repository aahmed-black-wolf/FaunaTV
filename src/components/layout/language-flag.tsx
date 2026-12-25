import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";

const FLAGS: Record<Locale, ReactNode> = {
  ar: (
    <>
      <path fill="#fff" d="M0 0h32v32H0z" />
      <path fill="#ce1126" d="M0 0h32v10.7H0z" />
      <path fill="#17171a" d="M0 21.3h32V32H0z" />
      <path
        fill="#c09300"
        d="m16 11.4 1 .9-.5.9 3.6-1-.3 5-2.1 1.2.6 1.9h-4.6l.6-1.9-2.1-1.2-.3-5 3.6 1-.5-.9z"
      />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h32v32H0z" />
      <path stroke="#fff" strokeWidth={6.4} d="m0 0 32 32M32 0 0 32" />
      <path stroke="#c8102e" strokeWidth={2.4} d="m0 0 32 32M32 0 0 32" />
      <path stroke="#fff" strokeWidth={10} d="M16 0v32M0 16h32" />
      <path stroke="#c8102e" strokeWidth={6} d="M16 0v32M0 16h32" />
    </>
  ),
};

/** A round flag shaded like a glass bead. Both flags share the same size, light and rim. */
export function LanguageFlag({ code, className }: { code: Locale; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <clipPath id="flag-disc">
          <circle cx="16" cy="16" r="15" />
        </clipPath>
        <radialGradient id="flag-depth" cx="0.38" cy="0.3" r="0.75">
          <stop offset="0.45" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id="flag-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.65" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="flag-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <g clipPath="url(#flag-disc)">
        {FLAGS[code]}
        <path fill="url(#flag-depth)" d="M0 0h32v32H0z" />
        <ellipse cx="16" cy="8" rx="11" ry="6.2" fill="url(#flag-gloss)" />
      </g>
      <circle cx="16" cy="16" r="15.2" stroke="url(#flag-rim)" strokeWidth={1.1} />
    </svg>
  );
}
