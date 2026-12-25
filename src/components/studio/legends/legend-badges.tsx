export function IncompleteBadge({
  missing,
  className = "",
}: {
  missing: string[];
  className?: string;
}) {
  if (missing.length === 0) return null;
  return (
    <span
      title={`ناقص: ${missing.join("، ")}`}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-nano font-bold whitespace-nowrap text-red-300 ${className}`}
    >
      ⚠ غير مكتمل
    </span>
  );
}

export function PremiumTag({ className = "" }: { className?: string }) {
  return (
    <span
      title="محتوى مميز — يتطلب اشتراكًا"
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-accent-gold/40 bg-accent-gold/10 px-2.5 py-0.5 text-nano font-bold whitespace-nowrap text-accent-gold ${className}`}
    >
      ♛ مميز
    </span>
  );
}

export function TierChip({
  label,
  count,
  active,
  onClick,
  tone = "neutral",
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  tone?: "neutral" | "gold";
}) {
  const activeClass =
    tone === "gold"
      ? "border-accent-gold/60 bg-accent-gold/15 text-accent-gold"
      : "border-white/30 bg-white/10 text-foreground";
  const idleClass =
    tone === "gold"
      ? "border-accent-gold/25 text-accent-gold/70 hover:border-accent-gold/45 hover:text-accent-gold"
      : "border-edge text-neutral-400 hover:border-white/25 hover:text-foreground";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-micro font-bold transition-colors duration-300 ${
        active ? activeClass : idleClass
      }`}
    >
      {label}
      <span className="tabular-nums opacity-70">{count}</span>
    </button>
  );
}
