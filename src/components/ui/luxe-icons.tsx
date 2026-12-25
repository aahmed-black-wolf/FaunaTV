type P = { className?: string };
const S = 1.4;

export function LuxeSearchIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth={S} />
      <path d="M15.5 15.5 20.5 20.5" stroke="currentColor" strokeWidth={S * 1.4} strokeLinecap="round" />
      <path
        className="text-accent-gold-bright"
        d="M8 6.2c.2 1 .5 1.3 1.5 1.5-1 .2-1.3.5-1.5 1.5-.2-1-.5-1.3-1.5-1.5 1-.2 1.3-.5 1.5-1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LuxeUserIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="9" r="3.4" stroke="currentColor" strokeWidth={S} />
      <path d="M5.8 19.2c1.2-3 3.5-4.4 6.2-4.4s5 1.4 6.2 4.4" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
      <path
        className="text-accent-gold-bright"
        d="M3.6 13.5a8.8 8.8 0 0 1 1.9-8.2M20.4 13.5a8.8 8.8 0 0 0-1.9-8.2"
        stroke="currentColor"
        strokeWidth={S}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LuxeMenuIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 8.5h16" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
      <path d="M9 15.5h11" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
      <circle className="text-accent-gold-bright" cx="4.8" cy="15.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function LuxeCloseIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
    </svg>
  );
}
