import type { SubsystemStatus } from "@/lib/db/admin-analytics";

const STATUS_STYLES: Record<SubsystemStatus, string> = {
  operational: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  degraded: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  down: "border-red-500/30 bg-red-500/10 text-red-300",
};

const STATUS_DOT: Record<SubsystemStatus, string> = {
  operational: "bg-emerald-400",
  degraded: "bg-amber-400",
  down: "bg-red-400",
};

const STATUS_LABELS: Record<SubsystemStatus, string> = {
  operational: "يعمل بشكل طبيعي",
  degraded: "أداء بطيء",
  down: "متوقف",
};

export function StatusPill({
  label,
  status,
  latencyMs,
}: {
  label: string;
  status: SubsystemStatus;
  latencyMs?: number | null;
}) {
  return (
    <div className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 ${STATUS_STYLES[status]}`}>
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${STATUS_DOT[status]} ${status === "operational" ? "animate-pulse" : ""}`}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p className="truncate text-xs font-bold text-white">{label}</p>
        <p className="truncate text-nano opacity-80">
          {STATUS_LABELS[status]}
          {latencyMs != null && ` · ${latencyMs}ms`}
        </p>
      </div>
    </div>
  );
}
