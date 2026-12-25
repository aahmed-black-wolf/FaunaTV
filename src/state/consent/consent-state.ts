import { create } from "zustand";
import {
  applyConsent,
  clearConsent,
  isNoticeDue,
  readConsent,
  writeConsent,
  type ConsentDecision,
  type ConsentRecord,
} from "@/lib/consent/consent";

type ConsentStore = {
  consent: ConsentRecord | null;
  /** False on the server and until the stored decision is read, so no banner flashes. */
  ready: boolean;
  noticeDue: boolean;
  preferencesOpen: boolean;
  hydrate: () => void;
  decide: (advertising: ConsentDecision) => void;
  reset: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

export const useConsent = create<ConsentStore>((set) => ({
  consent: null,
  ready: false,
  noticeDue: false,
  preferencesOpen: false,
  hydrate: () => {
    const consent = readConsent();
    if (consent) applyConsent(consent.advertising);
    set({ consent, ready: true, noticeDue: isNoticeDue() });
  },
  decide: (advertising) => {
    set({ consent: writeConsent(advertising), ready: true, noticeDue: false, preferencesOpen: false });
    applyConsent(advertising);
  },
  reset: () => {
    clearConsent();
    applyConsent("denied");
    set({ consent: null, ready: true });
  },
  openPreferences: () => set({ preferencesOpen: true }),
  closePreferences: () => set({ preferencesOpen: false }),
}));
