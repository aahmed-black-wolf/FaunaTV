import { MediaCardBody } from "@/components/common/media-card-body";
import { Link } from "@/components/ui/link";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

export type CardVariant = "medium" | "fluid";

const VARIANT: Record<CardVariant, { box: string; sizes: string }> = {
  medium: { box: "w-[248px] sm:w-[300px]", sizes: "(min-width: 640px) 300px, 248px" },
  fluid: {
    box: "h-full w-full",
    sizes: "(min-width: 1280px) 280px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw",
  },
};

export function PosterCard({
  item,
  variant = "medium",
}: {
  item: Pick<ShelfCardData, "href" | "title" | "kicker"> & { image: string | null };
  variant?: CardVariant;
}) {
  const { box, sizes } = VARIANT[variant];

  return (
    <Link
      href={item.href}
      data-card
      className={`group block shrink-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background ${box}`}
    >
      <MediaCardBody
        title={item.title}
        subtitle={item.kicker}
        image={item.image}
        sizes={sizes}
      />
    </Link>
  );
}
