import { Link } from "@/components/ui/link";
import { faunaTvLegendPath } from "@/lib/db/knowledge";
import type { Locale } from "@/i18n/routing";

export function WatchOnFaunaTv({
  legendSlug,
  isPremium,
  locale,
  label,
}: {
  legendSlug: string;
  isPremium: boolean;
  locale: Locale;
  label: string;
}) {
  return (
    <Link
      href={faunaTvLegendPath(locale, legendSlug)}
      className="group inline-flex items-center gap-2 rounded-xl border border-accent-gold/40 bg-accent-gold/[0.08] px-5 py-3 text-sm font-bold text-accent-gold transition-colors hover:bg-accent-gold/[0.14]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 transition-transform group-hover:scale-110"
      >
        <path d="M8 5v14l11-7z" />
      </svg>
      {label}
      {isPremium && (
        <span className="rounded-full bg-accent-gold/20 px-2 py-0.5 text-nano font-bold uppercase tracking-wide">
          Premium
        </span>
      )}
    </Link>
  );
}
