export type BadgeTone = "accent" | "neutral" | "solid";

const TONE: Record<BadgeTone, string> = {
  accent: "border border-accent-gold/40 bg-accent-gold/15 text-accent-gold",
  neutral: "border border-edge-strong bg-white/[0.08] text-neutral-200",
  solid: "chip-luxe-active",
};

export function Badge({
  tone = "accent",
  className = "",
  title,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      dir="auto"
      title={title}
      className={`inline-block rounded-full px-3.5 py-1.5 text-micro font-bold tracking-wide ${TONE[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
