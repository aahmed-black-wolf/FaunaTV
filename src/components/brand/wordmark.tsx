export function Wordmark({
  className = "",
  label,
  variant = "inline",
}: {
  className?: string;
  label: string;
  variant?: "inline" | "monument";
}) {
  return (
    <span
      lang="en"
      dir="ltr"
      role="img"
      aria-label={label}
      className={`wordmark-luxe ${variant === "monument" ? "wordmark-monument" : ""} ${className}`}
    >
      <span aria-hidden="true" className="inline-flex items-baseline">
        <span className="wm-chrome">FAUNA</span>
        <span className="wm-gold">TV</span>
      </span>
    </span>
  );
}
