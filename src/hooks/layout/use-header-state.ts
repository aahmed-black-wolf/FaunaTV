"use client";

import { useEffect, useState } from "react";

/** docked: at the top of the page. floating: scrolling up. hidden: scrolling down. */
export type HeaderState = "docked" | "floating" | "hidden";

/** Within this offset the header sits in its place at the top of the page. */
const TOP_ZONE = 24;
/** Movement needed before the direction counts, so a resting finger does not make it flicker. */
const MIN_TRAVEL = 8;

export function useHeaderState(): HeaderState {
  const [state, setState] = useState<HeaderState>("docked");

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    if (lastY > TOP_ZONE) frame = requestAnimationFrame(() => {
      frame = 0;
      setState("floating");
    });

    const update = () => {
      frame = 0;
      // iOS reports offsets past both ends while it bounces.
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(maxY, 0));
      if (y <= TOP_ZONE) {
        lastY = y;
        setState("docked");
        return;
      }
      if (Math.abs(y - lastY) < MIN_TRAVEL) return;
      setState(y > lastY ? "hidden" : "floating");
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
