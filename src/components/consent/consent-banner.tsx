"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/components/ui/link";
import { Button } from "@/components/ui/button";
import { CloseIcon } from "@/components/ui/icon";
import { markNoticeShown } from "@/lib/consent/consent";
import { useConsent } from "@/state/consent/consent-state";

const NOTICE_DELAY_MS = 4000;
const NOTICE_VISIBLE_MS = 12000;

const NOTICE_CHOICE =
  "min-h-10 rounded-full bg-white/10 px-4 text-caption font-bold text-white transition-colors duration-300 hover:bg-white/20";

function PreferencesDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations();
  const consent = useConsent();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [advertising, setAdvertising] = useState<boolean>(
    consent.consent?.advertising === "granted"
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
      <div
        className="absolute inset-0 bg-black/75"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consent-dialog-title"
        tabIndex={-1}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-edge bg-[#111] p-6 shadow-2xl focus:outline-none md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="consent-dialog-title"
            className="font-heading text-xl font-black text-white md:text-2xl"
          >
            {t("consent.dialogTitle")}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("consent.dialogClose")}
            className="shrink-0 rounded-full border border-edge p-2 text-neutral-400 transition-colors duration-300 hover:border-accent-gold/40 hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-caption leading-relaxed text-neutral-400">
          {t("consent.dialogIntro")}
        </p>

        <div className="mt-6 space-y-3">
          <div className="rounded-2xl border border-edge bg-white/[0.02] p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-heading text-body font-bold text-white">
                {t("consent.essentialTitle")}
              </p>
              <span className="shrink-0 rounded-full border border-edge px-3 py-1 text-micro font-semibold text-neutral-400">
                {t("consent.alwaysOn")}
              </span>
            </div>
            <p className="mt-2 text-caption leading-relaxed text-neutral-500">
              {t("consent.essentialBody")}
            </p>
          </div>

          <div className="rounded-2xl border border-edge bg-white/[0.02] p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-heading text-body font-bold text-white">
                {t("consent.analyticsTitle")}
              </p>
              <span className="shrink-0 rounded-full border border-edge px-3 py-1 text-micro font-semibold text-neutral-400">
                {t("consent.alwaysOn")}
              </span>
            </div>
            <p className="mt-2 text-caption leading-relaxed text-neutral-500">
              {t("consent.analyticsBody")}
            </p>
          </div>

          <label className="flex cursor-pointer gap-4 rounded-2xl border border-edge bg-white/[0.02] p-4 transition-colors duration-300 hover:border-accent-gold/30 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-gold/60">
            <input
              type="checkbox"
              checked={advertising}
              onChange={(e) => setAdvertising(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-gold)] focus-visible:outline-none"
            />
            <span className="min-w-0">
              <span className="block font-heading text-body font-bold text-white">
                {t("consent.advertisingTitle")}
              </span>
              <span className="mt-2 block text-caption leading-relaxed text-neutral-500">
                {t("consent.advertisingBody")}
              </span>
            </span>
          </label>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/legal/cookies"
            className="rounded-md text-caption font-medium text-accent-gold underline decoration-accent-gold/35 underline-offset-4 transition-colors duration-300 hover:decoration-accent-gold"
          >
            {t("consent.readPolicy")}
          </Link>
          <Button
            variant="accent"
            size="sm"
            onClick={() => consent.decide(advertising ? "granted" : "denied")}
          >
            {t("consent.savePreferences")}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Shows up once the visitor has settled in, then leaves on its own if they carry on browsing. */
function ConsentNotice() {
  const t = useTranslations("consent");
  const { decide, openPreferences } = useConsent();
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      markNoticeShown();
      setVisible(true);
    }, NOTICE_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible || held) return;
    const timer = setTimeout(() => setVisible(false), NOTICE_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [visible, held]);

  return (
    <div
      role="region"
      aria-label={t("bannerAria")}
      inert={!visible}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-2xl border border-edge bg-[#141416] py-3 ps-4 pe-3 shadow-xl transition-[opacity,translate] duration-500 sm:inset-x-auto sm:start-5 sm:bottom-5 sm:w-[340px] ${
        visible ? "" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="flex items-start gap-2">
        <p className="min-w-0 flex-1 pt-1 text-caption leading-relaxed text-neutral-200">
          {t("bannerBody")}
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label={t("dialogClose")}
          className="-me-1 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors duration-300 hover:text-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-1 flex items-center gap-2">
        <button type="button" onClick={() => decide("granted")} className={NOTICE_CHOICE}>
          {t("acceptAll")}
        </button>
        <button type="button" onClick={() => decide("denied")} className={NOTICE_CHOICE}>
          {t("rejectAll")}
        </button>
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            openPreferences();
          }}
          className="ms-auto min-h-10 px-2 text-caption text-neutral-400 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
        >
          {t("managePreferences")}
        </button>
      </div>
    </div>
  );
}

export function ConsentBanner() {
  const { noticeDue, preferencesOpen, hydrate, closePreferences } = useConsent();

  useEffect(hydrate, [hydrate]);

  return (
    <>
      {noticeDue && <ConsentNotice />}
      {preferencesOpen && <PreferencesDialog onClose={closePreferences} />}
    </>
  );
}
