"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const REDIRECT_DELAY_MS = 2200;

/** Leaves the success notice readable before moving on. */
export function useDelayedRedirect(): (href: string) => void {
  const router = useRouter();
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (href) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => router.replace(href), REDIRECT_DELAY_MS);
  };
}
