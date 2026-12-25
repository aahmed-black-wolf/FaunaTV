import { CardArtwork } from "./card-artwork";
import { Link } from "@/components/ui/link";

export function CategoryCard({
  title,
  image,
  href,
}: {
  title: string;
  image: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      data-card
      className="group relative block w-[300px] shrink-0 rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-[380px] md:w-[460px] lg:w-[560px] xl:w-[620px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] bg-[radial-gradient(60%_60%_at_50%_60%,rgb(var(--accent-gold-rgb)/0.35),transparent_70%)] opacity-0 transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-100"
      />

      <article className="relative w-full overflow-hidden rounded-[28px] bg-[#0c0c0f] shadow-[0_30px_60px_-28px_rgba(0,0,0,0.95)]" style={{ aspectRatio: "16 / 10" }}>
        <CardArtwork
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 560px, (min-width: 768px) 460px, (min-width: 640px) 380px, 300px"
          className="object-cover transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-[1.07]"
        />

        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 via-55% to-transparent" />
          <div className="absolute inset-0 bg-black/20 transition-opacity duration-700 group-hover:opacity-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-accent-gold/[0.04] to-transparent" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-8">
          <div className="transition-transform duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1">
            <span
              aria-hidden="true"
              className="mb-4 block h-px w-12 bg-gradient-to-r from-accent-gold to-transparent transition-[width] duration-700 ease-[var(--ease-cine)] group-hover:w-28 rtl:bg-gradient-to-l"
            />
            <div className="flex items-end justify-between gap-4">
              <h3 className="font-heading text-h2 leading-heading font-black text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.95)]">
                {title}
              </h3>
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-gold/40 bg-black/55 text-accent-gold-bright transition-all duration-700 ease-[var(--ease-cine)] group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent-gold group-hover:text-black"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="luxe-edge pointer-events-none absolute inset-0 z-10" />
        <div
          aria-hidden="true"
          className="luxe-frame pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </article>
    </Link>
  );
}
