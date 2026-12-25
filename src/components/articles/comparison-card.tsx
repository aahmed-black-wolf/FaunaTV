import { ContentCard, CardImage } from "@/components/common/content-card";
import { comparePath } from "@/lib/db/knowledge";
import type { ComparisonSummary } from "@/lib/db/knowledge";
import type { Locale } from "@/i18n/routing";

export function ComparisonCard({
  comparison,
  locale,
  vsLabel,
}: {
  comparison: ComparisonSummary;
  locale: Locale;
  vsLabel: string;
}) {
  return (
    <ContentCard
      href={comparePath(locale, comparison.translated_slug)}
      label={comparison.title}
      title={comparison.title}
      mediaSlot={
        <>
          <div className="absolute inset-0 grid grid-cols-2">
            {[comparison.animal_a, comparison.animal_b].map((animal, i) => (
              <div key={i} className="relative overflow-hidden bg-white/[0.03]">
                <CardImage
                  media={{
                    src: animal?.media?.public_url,
                    alt: animal?.image_alt ?? animal?.common_name,
                  }}
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 23vw, 190px"
                />
              </div>
            ))}
          </div>

          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-edge-hairline"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-edge-gold bg-background text-micro font-black uppercase tracking-wide text-accent-gold shadow-cine-sm"
          >
            {vsLabel}
          </span>
        </>
      }
    >
      {comparison.summary && (
        <p className="line-clamp-2 text-body leading-body text-neutral-400">
          {comparison.summary}
        </p>
      )}
    </ContentCard>
  );
}
