import type { LocalizationStatus } from "@/lib/studio/localization-status";

const LOCALIZATION_BADGE_STYLES: Record<LocalizationStatus, string> = {
  complete: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  partial: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  none: "border-edge-strong bg-white/5 text-neutral-500",
};

const LOCALIZATION_BADGE_LABELS: Record<LocalizationStatus, string> = {
  complete: "EN ✓ Localized",
  partial: "Draft",
  none: "Not Localized",
};

export function LocalizationBadge({
  status,
  className = "",
}: {
  status: LocalizationStatus;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-nano font-bold whitespace-nowrap ${LOCALIZATION_BADGE_STYLES[status]} ${className}`}
    >
      {LOCALIZATION_BADGE_LABELS[status]}
    </span>
  );
}
