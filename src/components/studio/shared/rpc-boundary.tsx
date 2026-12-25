import type { ReactNode } from "react";
import type { AsyncState } from "@/lib/studio/async-state";

export function RpcBoundary<T>({
  state,
  skeletonRows = 4,
  children,
}: {
  state: AsyncState<T>;
  skeletonRows?: number;
  children: (data: T) => ReactNode;
}) {
  if (state.status === "loading") {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: skeletonRows }).map((_, i) => (
          <div key={i} className="skeleton h-28 rounded-2xl" />
        ))}
      </div>
    );
  }
  if (state.status === "error") {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-center text-sm text-red-300">
        تعذر تحميل البيانات: {state.message}
      </div>
    );
  }
  return <>{children(state.data)}</>;
}
