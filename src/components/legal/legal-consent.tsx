"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/components/ui/link";
import { legalPath } from "@/lib/legal/legal-paths";

const CONSENT_SLUGS = {
  terms: "terms",
  privacy: "privacy",
} as const;

export function LegalConsent({
  checked,
  onChange,
  showError = false,
  id = "legal-consent",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  showError?: boolean;
  id?: string;
}) {
  const c = useTranslations("legalConsent");

  const links = (
    <>
      <Link
        href={legalPath(CONSENT_SLUGS.terms)}
        target="_blank"
        rel="noopener"
        className="font-semibold text-accent-gold underline underline-offset-2 hover:text-accent-gold-bright"
      >
        {c("docs.terms")}
      </Link>
      {c("separator")}
      <Link
        href={legalPath(CONSENT_SLUGS.privacy)}
        target="_blank"
        rel="noopener"
        className="font-semibold text-accent-gold underline underline-offset-2 hover:text-accent-gold-bright"
      >
        {c("docs.privacy")}
      </Link>
    </>
  );

  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-describedby={showError ? `${id}-error` : undefined}
          aria-invalid={showError || undefined}
          className={`mt-[3px] h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-gold)] ${
            showError ? "outline outline-2 outline-offset-2 outline-red-400/70" : ""
          }`}
        />
        <span className="text-caption leading-[1.85] text-neutral-400">
          {c("registerLead")} {links}
          {c("suffix")}
        </span>
      </label>

      {showError && (
        <p id={`${id}-error`} role="alert" className="mt-2 ps-7 text-caption text-red-300">
          {c("required")}
        </p>
      )}
    </div>
  );
}
