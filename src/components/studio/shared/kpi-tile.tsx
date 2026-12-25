import type { ReactNode } from "react";

export function KpiTile({
  label,
  value,
  valueLabel,
  suffix = "",
  icon,
  trendPercent,
}: {
  label: string;
  value?: number;
  valueLabel?: string;
  suffix?: string;
  icon?: ReactNode;
  trendPercent?: number | null;
}) {
  const showTrend = trendPercent !== undefined && trendPercent !== null;
  const trendPositive = (trendPercent ?? 0) >= 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-edge p-6 transition-transform duration-500 ease-[var(--ease-cine)] hover:-translate-y-0.5">
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          {icon && (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-gold/10 text-accent-gold">
              {icon}
            </span>
          )}
          {showTrend && (
            <span
              dir="ltr"
              className={`shrink-0 rounded-full px-2 py-0.5 text-micro font-bold ${
                trendPositive ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"
              }`}
            >
              {trendPositive ? "▲" : "▼"} {Math.abs(trendPercent ?? 0).toFixed(1)}%
            </span>
          )}
        </div>
        {valueLabel !== undefined ? (
          <p className="mt-5 truncate font-heading text-xl font-black text-white sm:text-2xl">{valueLabel || "—"}</p>
        ) : (
          <p dir="ltr" className="mt-5 truncate font-heading text-3xl font-black text-white sm:text-4xl">
            {(value ?? 0).toLocaleString()}
            {suffix}
          </p>
        )}
        <p className="mt-2 text-xs font-semibold text-neutral-400">{label}</p>
      </div>
    </div>
  );
}
