export function Eyebrow({
  label,
  size = "md",
  className = "",
}: {
  label: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const scale = SIZES[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className={`eyebrow-dash ${scale.dash}`} />
      <span
        aria-hidden="true"
        className="h-1 w-1 shrink-0 rotate-45 bg-accent-gold shadow-[0_0_8px_rgb(var(--accent-gold-rgb)/0.9)]"
      />
      <span className={`font-bold tracking-eyebrow ${scale.label}`}>{label}</span>
    </div>
  );
}

const SIZES = {
  sm: { dash: "w-8", label: "text-micro text-accent-gold/75" },
  md: { dash: "w-10", label: "text-micro text-accent-gold" },
  lg: { dash: "w-14", label: "text-caption text-accent-gold" },
} as const;
