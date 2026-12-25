import { Eyebrow } from "./eyebrow";
import { LuxeTitle } from "./luxe-title";

const SCALE = {
  compact: {
    gap: "mb-2.5",
    eyebrow: "sm",
    title: "text-h3",
    subtitle: "mt-2 text-caption leading-body text-neutral-400",
  },
  standard: {
    gap: "mb-3",
    eyebrow: "md",
    title: "text-h2",
    subtitle: "mt-3 text-body leading-body text-neutral-400",
  },
  headline: {
    gap: "mb-5",
    eyebrow: "lg",
    title: "text-display",
    subtitle: "mt-5 max-w-2xl text-lede leading-body text-neutral-400",
  },
} as const;

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  scale = "standard",
  className = "",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  scale?: "compact" | "standard" | "headline";
  className?: string;
}) {
  const s = SCALE[scale];

  return (
    <div className={className}>
      <Eyebrow label={eyebrow} size={s.eyebrow} className={s.gap} />

      <h2
        className={`font-heading font-black leading-heading tracking-[-0.01em] text-white ${s.title} ${
          scale === "compact" ? "" : "text-silk"
        }`}
      >
        {scale === "headline" ? <LuxeTitle title={title} /> : title}
      </h2>

      {subtitle && <p className={s.subtitle}>{subtitle}</p>}
    </div>
  );
}

