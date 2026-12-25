import { CardArtwork } from "./card-artwork";

const HEIGHT = {
  tall: "min-h-[min(92svh,860px)]",
  medium: "min-h-[min(72svh,680px)]",
} as const;

/**
 * Photo first, words second. Phones get the picture across the top with the text over its faded
 * lower edge; wide screens give it the far two thirds, so small source photos are not over-stretched.
 */
export function ImmersiveHero({
  image,
  alt,
  behind = [],
  height = "medium",
  top,
  children,
}: {
  image: string | null | undefined;
  alt: string;
  /** Photos kept underneath: the one being left, so changes cross-fade, and the next, so it is already loaded. */
  behind?: string[];
  height?: keyof typeof HEIGHT;
  top?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className={`relative isolate flex flex-col overflow-hidden ${HEIGHT[height]}`}>
      <div className="hero-photo absolute inset-x-0 top-0 -z-10 h-[68%] lg:start-auto lg:end-0 lg:h-full lg:w-[68%]">
        {[...behind, image].map((src, index) => {
          const isCurrent = index === behind.length;
          return (
            <CardArtwork
              key={src}
              src={src}
              alt={isCurrent ? alt : ""}
              fill
              priority={isCurrent && behind.length === 0}
              loading={isCurrent && behind.length === 0 ? undefined : "eager"}
              // Just under full width: the sharpest phones then take the 1080 file, half the weight of 1920.
              sizes="(min-width: 1024px) 68vw, 90vw"
              className={`object-cover object-[50%_25%] ${
                isCurrent && behind.length > 0 ? "animate-fade-in" : ""
              }`}
            />
          );
        })}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent"
        />
      </div>
      {top}
      <div className="page-container mt-auto pt-40 pb-8 md:pb-12">{children}</div>
    </section>
  );
}
