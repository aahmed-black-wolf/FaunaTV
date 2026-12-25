"use client";

import { useToastStore } from "@/state/ui/toast-state";

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] mx-auto flex w-full max-w-sm flex-col items-center gap-2 px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`animate-panel-in pointer-events-auto w-full rounded-2xl border bg-black/90 px-4 py-3 text-sm font-semibold shadow-2xl ${
            toast.kind === "success"
              ? "border-accent-gold/40 text-accent-gold"
              : "border-red-500/40 text-red-300"
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
