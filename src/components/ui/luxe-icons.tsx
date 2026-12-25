type P = { className?: string };
const S = 1.7;

export function LuxeSearchIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth={S} />
      <path d="M15.5 15.5 20.5 20.5" stroke="currentColor" strokeWidth={S * 1.4} strokeLinecap="round" />
    </svg>
  );
}

export function LuxeUserIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="9" r="3.4" stroke="currentColor" strokeWidth={S} />
      <path d="M5.8 19.2c1.2-3 3.5-4.4 6.2-4.4s5 1.4 6.2 4.4" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
    </svg>
  );
}

export function LuxeMenuIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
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
