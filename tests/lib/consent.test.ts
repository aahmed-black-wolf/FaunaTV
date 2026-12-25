import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isNoticeDue, markNoticeShown, readConsent, writeConsent } from "@/lib/consent/consent";

const DAY_MS = 24 * 60 * 60 * 1000;

beforeEach(() => {
  const items = new Map<string, string>();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => items.set(key, value),
      removeItem: (key: string) => items.delete(key),
    },
  });
  vi.useFakeTimers({ now: new Date("2026-12-26T00:00:00Z") });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("consent notice", () => {
  it("never counts an ignored notice as consent", () => {
    markNoticeShown();
    expect(readConsent()).toBeNull();
  });

  it("stays away for a week after being shown, then may ask again", () => {
    expect(isNoticeDue()).toBe(true);
    markNoticeShown();
    vi.advanceTimersByTime(6 * DAY_MS);
    expect(isNoticeDue()).toBe(false);
    vi.advanceTimersByTime(2 * DAY_MS);
    expect(isNoticeDue()).toBe(true);
  });

  it.each(["granted", "denied"] as const)("stops asking once the visitor chose %s", (choice) => {
    writeConsent(choice);
    vi.advanceTimersByTime(30 * DAY_MS);
    expect(isNoticeDue()).toBe(false);
  });
});
