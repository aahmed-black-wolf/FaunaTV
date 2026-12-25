export function Tag({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-edge bg-white/[0.04] px-3 py-1 text-micro font-semibold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/40 hover:text-accent-gold ${className}`}
    >
      {children}
    </span>
  );
}
