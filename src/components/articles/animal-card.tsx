import { ContentCard } from "@/components/common/content-card";
import { Badge } from "@/components/ui/badge";
import { animalPath } from "@/lib/db/knowledge";
import type { AnimalSummary } from "@/lib/db/knowledge";
import type { Locale } from "@/i18n/routing";
import { iucnLabel, iucnTooltip } from "@/i18n/taxonomy";

export function AnimalCard({
  animal,
  locale,
}: {
  animal: AnimalSummary;
  locale: Locale;
}) {
  return (
    <ContentCard
      href={animalPath(locale, animal.translated_slug)}
      label={animal.common_name}
      title={animal.common_name}
      aspect="aspect-[4/3]"
      media={{ src: animal.media?.public_url, alt: animal.image_alt ?? animal.common_name }}
      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 300px"
      mediaOverlay={
        animal.conservation_status && (
          <Badge
            tone="solid"
            className="absolute end-3 top-3"
            title={iucnTooltip(animal.conservation_status, locale)}
          >
            {iucnLabel(animal.conservation_status, locale)}
          </Badge>
        )
      }
    >
      {animal.scientific_name && (
        <p className="text-caption italic text-neutral-500">{animal.scientific_name}</p>
      )}

      {animal.summary && (
        <p className="line-clamp-2 text-body leading-body text-neutral-400">{animal.summary}</p>
      )}
    </ContentCard>
  );
}
