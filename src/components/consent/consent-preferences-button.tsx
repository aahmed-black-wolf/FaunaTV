"use client";

import { useTranslations } from "next-intl";
import { useConsent } from "@/state/consent/consent-state";

export function ConsentPreferencesButton() {
  const t = useTranslations();
  const consent = useConsent();

  if (!consent.ready) return null;

  const granted = consent.consent?.advertising === "granted";

  return (
    <button
      type="button"
      onClick={consent.openPreferences}
      className="inline-flex min-h-10 items-center gap-2 rounded-md text-caption text-neutral-400 transition-colors duration-200 hover:text-white md:min-h-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
    >
      {t("consent.footerButton")}
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-nano font-semibold ${
          granted
            ? "border-accent-gold/35 text-accent-gold/90"
            : "border-edge-strong text-neutral-500"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${granted ? "bg-accent-gold" : "bg-neutral-600"}`}
        />
        {granted ? t("consent.statusGranted") : t("consent.statusDenied")}
      </span>
    </button>
  );
}
