import { sumLocalizationCounts, type FieldPair } from "@/lib/studio/localization-status";

export function LocalizationProgressBar({
  pairsPerRow,
  className = "",
}: {
  pairsPerRow: FieldPair[][];
  className?: string;
}) {
  const { filled, total } = sumLocalizationCounts(pairsPerRow);
  const percent = total > 0 ? Math.round((filled / total) * 100) : 0;
  return (
    <div
      className={`rounded-2xl border border-edge bg-white/[0.03] p-4 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold text-neutral-300">Localization Progress</p>
        <p dir="ltr" className="text-xs font-bold text-neutral-400">
          {filled} / {total} <span className="text-accent-gold">· {percent}%</span>
        </p>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-accent-gold transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
