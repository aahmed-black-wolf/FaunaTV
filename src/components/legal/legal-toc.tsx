"use client";

import { useEffect, useState } from "react";

type TocEntry = { id: string; heading: string; children?: { id: string; heading: string }[] };

export function LegalToc({
  entries,
  label,
}: {
  entries: TocEntry[];
  label: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = entries.flatMap((e) => [e.id, ...(e.children ?? []).map((c) => c.id)]);
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (records) => {
        const visible = records.filter((r) => r.isIntersecting);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-88px 0px -70% 0px", threshold: 0 }
    );

    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [entries]);

  return (
    <nav aria-label={label} className="text-sm">
      <p className="mb-4 text-micro font-bold tracking-[0.24em] text-accent-gold/70">
        {label}
      </p>
      <ol className="space-y-1 border-s border-edge ps-4">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              aria-current={active === entry.id ? "true" : undefined}
              className={`-ms-4 block border-s-2 py-1.5 ps-4 leading-snug transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 ${
                active === entry.id
                  ? "border-accent-gold font-semibold text-accent-gold"
                  : "border-transparent text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {entry.heading}
            </a>
            {entry.children && entry.children.length > 0 && (
              <ol className="space-y-1 ps-4">
                {entry.children.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`#${child.id}`}
                      aria-current={active === child.id ? "true" : undefined}
                      className={`block py-1 text-caption leading-snug transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 ${
                        active === child.id
                          ? "font-semibold text-accent-gold"
                          : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      {child.heading}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
