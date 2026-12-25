/** The brand name. With a slogan, the two share one width, closed by a thin rule on each side. */
export function Wordmark({
  className = "",
  label,
  slogan,
}: {
  className?: string;
  label: string;
  slogan?: string;
}) {
  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span lang="en" dir="ltr" role="img" aria-label={label} className="wordmark-luxe">
        <span aria-hidden="true" className="inline-flex items-baseline">
          <span className="wm-chrome">FAUNA</span>
          <span className="wm-gold">TV</span>
        </span>
      </span>
      {slogan && <span className="wordmark-slogan">{slogan}</span>}
    </span>
  );
}
