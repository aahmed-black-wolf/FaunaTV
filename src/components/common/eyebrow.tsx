const SIZES = {
  md: "text-caption",
  lg: "text-body",
} as const;

export function Eyebrow({
  label,
  size = "md",
  className = "",
}: {
  label: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return <p className={`font-semibold text-neutral-400 ${SIZES[size]} ${className}`}>{label}</p>;
}
