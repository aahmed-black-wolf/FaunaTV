export type ConsentDecision = "granted" | "denied";

export type ConsentRecord = {
  advertising: ConsentDecision;
  decidedAt: string;
  version: number;
};

export const CONSENT_STORAGE_KEY = "wl:consent";
export const CONSENT_VERSION = 1;

const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

type ConsentSignals = {
  ad_storage: ConsentDecision;
  ad_user_data: ConsentDecision;
  ad_personalization: ConsentDecision;
  analytics_storage: ConsentDecision;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function signalsFor(advertising: ConsentDecision): ConsentSignals {
  return {
    ad_storage: advertising,
    ad_user_data: advertising,
    ad_personalization: advertising,
    analytics_storage: "denied",
  };
}

export function readConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (parsed.advertising !== "granted" && parsed.advertising !== "denied") return null;
    if (typeof parsed.decidedAt !== "string") return null;

    const age = Date.now() - new Date(parsed.decidedAt).getTime();
    if (!Number.isFinite(age) || age > CONSENT_MAX_AGE_MS) return null;

    return {
      advertising: parsed.advertising,
      decidedAt: parsed.decidedAt,
      version: CONSENT_VERSION,
    };
  } catch {
    return null;
  }
}

export function writeConsent(advertising: ConsentDecision): ConsentRecord {
  const record: ConsentRecord = {
    advertising,
    decidedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
  }
  return record;
}

export function clearConsent(): void {
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
  }
}

const NOTICE_STORAGE_KEY = "wl:consent-notice";
const NOTICE_REPEAT_MS = 7 * 24 * 60 * 60 * 1000;

/** Ignoring the notice is not an answer: consent stays denied and we only wait before asking again. */
export function isNoticeDue(): boolean {
  if (readConsent()) return false;
  try {
    const shownAt = Number(window.localStorage.getItem(NOTICE_STORAGE_KEY));
    return !shownAt || Date.now() - shownAt > NOTICE_REPEAT_MS;
  } catch {
    return true;
  }
}

export function markNoticeShown(): void {
  try {
    window.localStorage.setItem(NOTICE_STORAGE_KEY, String(Date.now()));
  } catch {
  }
}

export function applyConsent(advertising: ConsentDecision): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  const gtag =
    window.gtag ??
    ((...args: unknown[]) => {
      window.dataLayer?.push(args);
    });
  window.gtag = gtag;
  gtag("consent", "update", signalsFor(advertising));
}
