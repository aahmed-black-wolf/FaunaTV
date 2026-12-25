"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { StudioSection } from "@/lib/studio/sections";

export function StudioNav({ sections }: { sections: StudioSection[] }) {
  const pathname = usePathname();
  return (
    <div className="border-b border-edge bg-black/90">
      <nav
        aria-label="أقسام الاستوديو"
        className="scrollbar-none mx-auto flex w-full max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 md:px-10"
      >
        {sections.map((section) => {
          const isActive = pathname === section.href;
          return (
            <Link
              key={section.href}
              href={section.href}
              aria-current={isActive ? "page" : undefined}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition-colors duration-300 ${
                isActive
                  ? "border-accent-gold bg-accent-gold text-background"
                  : "border-edge-strong bg-white/5 text-neutral-300 hover:border-accent-gold/50 hover:text-accent-gold"
              }`}
            >
              {section.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
