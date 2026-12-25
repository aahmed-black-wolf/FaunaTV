import type { ReactNode } from "react";
import { GhostButton } from "./buttons";

export function GlassPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-edge p-5 shadow-2xl md:p-6 ${className}`}
    >
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function EmptyPanel({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-edge-strong bg-white/[0.02] p-8 text-center text-sm text-neutral-500">
      {message}
    </div>
  );
}

export function LoadingRows() {
  return (
    <div className="space-y-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-16 animate-pulse rounded-2xl border border-edge-hairline bg-white/[0.04]"
        />
      ))}
    </div>
  );
}

export function LoadErrorPanel({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center">
      <p className="text-sm text-red-300">تعذر تحميل البيانات: {message}</p>
      <GhostButton onClick={onRetry} className="mt-4">
        إعادة المحاولة ↻
      </GhostButton>
    </div>
  );
}
