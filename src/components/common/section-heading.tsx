const SCALE = {
  compact: "text-h3",
  standard: "text-h2",
} as const;

export function SectionHeading({
  title,
  subtitle,
  scale = "standard",
  className = "",
}: {
  title: string;
  subtitle?: string | null;
  scale?: keyof typeof SCALE;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className={`font-heading font-black leading-heading text-white ${SCALE[scale]}`}>{title}</h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-body leading-body text-neutral-400">{subtitle}</p>
      )}
    </div>
  );
}
