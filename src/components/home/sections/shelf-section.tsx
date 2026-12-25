import { SectionHeading } from "@/components/common/section-heading";
import { Link } from "@/components/ui/link";
import type { HomeShelf } from "@/lib/home/shelf";

export function ShelfSection({ shelf, children }: { shelf: HomeShelf; children: React.ReactNode }) {
  return (
    <section id={shelf.id} className="py-7 md:py-10">
      <div className="page-container">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 md:mb-6">
          <SectionHeading
            title={shelf.title}
            subtitle={shelf.subtitle}
          />
          {shelf.more && (
            <Link
              href={shelf.more.href}
              className="shrink-0 py-1 text-caption font-bold text-accent-gold underline-offset-4 hover:underline"
            >
              {shelf.more.label}
            </Link>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
