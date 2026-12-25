"use client";

import { useSyncExternalStore } from "react";
import { SERVER_SEED } from "@/lib/randomize";

const SEED_KEY = "wl:seed";

let cachedSeed: number | null = null;

function getSessionSeed(): number {
  if (cachedSeed !== null) return cachedSeed;
  try {
    const stored = window.sessionStorage.getItem(SEED_KEY);
    if (stored) {
      cachedSeed = Number(stored);
      return cachedSeed;
    }
  } catch {
  }
  const fresh = Math.floor(Math.random() * 2 ** 31);
  cachedSeed = fresh;
  try {
    window.sessionStorage.setItem(SEED_KEY, String(fresh));
  } catch {
  }
  return fresh;
}

const subscribeNever = () => () => {};

export function useSessionSeed(): number {
  return useSyncExternalStore(subscribeNever, getSessionSeed, () => SERVER_SEED);
}
