"use client";

import { useEffect, useState } from "react";

/** The id of the last section whose top has passed the upper third of the screen. */
export function useActiveSection(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join(" ");

  useEffect(() => {
    const nodes = key.split(" ").flatMap((id) => document.getElementById(id) ?? []);
    if (nodes.length === 0) return;

    const update = () => {
      const line = window.innerHeight / 3;
      const passed = nodes.filter((node) => node.getBoundingClientRect().top <= line);
      setActiveId(passed.at(-1)?.id ?? null);
    };
    const observer = new IntersectionObserver(update, { rootMargin: "0px 0px -66% 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}
