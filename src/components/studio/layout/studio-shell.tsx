"use client";

import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { useLogout } from "@/hooks/studio/use-logout";
import type { StudioSection } from "@/lib/studio/sections";
import { StudioNav } from "./studio-nav";

export function StudioShell({
  sections,
  children,
}: {
  sections: StudioSection[];
  children: ReactNode;
}) {
  const logout = useLogout();

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-40 border-b border-edge bg-black/95">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-10">
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <span className="font-heading text-lg font-black text-accent-gold [text-shadow:0_0_16px_rgb(var(--accent-gold-rgb)/0.4)]">
              فاونا تيفي
            </span>
            <span className="rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-micro font-bold text-accent-gold">
              الاستوديو
            </span>
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            className="rounded-full border border-edge-strong bg-white/5 px-4 py-2 text-xs font-semibold text-neutral-300 transition-colors duration-300 hover:border-red-500/40 hover:text-red-300"
          >
            تسجيل الخروج ⎋
          </button>
        </div>
      </header>
      <StudioNav sections={sections} />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-10">{children}</main>
    </div>
  );
}
