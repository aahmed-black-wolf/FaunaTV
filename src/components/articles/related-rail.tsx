import { Link } from "@/components/ui/link";
import { PostCard } from "./post-card";
import { AnimalCard } from "./animal-card";
import { comparePath } from "@/lib/db/knowledge";
import type { RelatedContent, ComparisonSummary } from "@/lib/db/knowledge";
import type { Locale } from "@/i18n/routing";

export function RelatedRail({
  related,
  locale,
  labels,
}: {
  related: RelatedContent;
  locale: Locale;
  labels: {
    articles: string;
    events: string;
    legends: string;
    animals: string;
    comparisons: string;
  };
}) {
  const hasAny =
    related.articles.length ||
    related.events.length ||
    related.legends.length ||
    related.animals.length ||
    related.comparisons.length;

  if (!hasAny) return null;

  return (
    <div className="mt-16 space-y-14">
      {related.animals.length > 0 && (
        <Section heading={labels.animals}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.animals.map((animal) => (
              <AnimalCard key={animal.id} animal={animal} locale={locale} />
            ))}
          </div>
        </Section>
      )}

      {related.articles.length > 0 && (
        <Section heading={labels.articles}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.articles.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        </Section>
      )}

      {related.legends.length > 0 && (
        <Section heading={labels.legends}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.legends.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        </Section>
      )}

      {related.events.length > 0 && (
        <Section heading={labels.events}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.events.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        </Section>
      )}

      {related.comparisons.length > 0 && (
        <Section heading={labels.comparisons}>
          <div className="flex flex-wrap gap-3">
            {related.comparisons.map((cmp) => (
              <ComparisonChip key={cmp.id} comparison={cmp} locale={locale} />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-heading text-2xl font-bold text-white">{heading}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function ComparisonChip({
  comparison,
  locale,
}: {
  comparison: ComparisonSummary;
  locale: Locale;
}) {
  return (
    <Link
      href={comparePath(locale, comparison.translated_slug)}
      className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.04] px-4 py-2 text-sm font-semibold text-neutral-200 transition-colors hover:border-accent-gold/40 hover:text-accent-gold"
    >
      {comparison.title}
    </Link>
  );
}
