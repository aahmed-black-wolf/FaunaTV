import { SectionHeading } from "@/components/common/section-heading";
import { LazyShelf } from "@/components/home/sections/lazy-shelf";
import { Link } from "@/components/ui/link";
import type { Locale } from "@/i18n/routing";
import type { HomeShelf } from "@/lib/home/shelf";
import { LibraryTabs } from "./library-tabs";

export function HomeLibrary({ shelves, locale }: { shelves: HomeShelf[]; locale: Locale }) {
  if (shelves.length === 0) return null;
  const title = locale === "ar" ? "اقرأ عن البرية" : "Read about the wild";

  return (
    <section id="knowledge" className="py-7 md:py-10">
      <SectionHeading title={title} className="page-container mb-4" />
      <LibraryTabs
        label={title}
        tabs={shelves.map((shelf) => ({
          key: shelf.id,
          label: shelf.title,
          panel: <LibraryPanel shelf={shelf} />,
        }))}
      />
    </section>
  );
}

function LibraryPanel({ shelf }: { shelf: HomeShelf }) {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="sr-only">{shelf.title}</h3>
        <p className="text-body text-neutral-400">{shelf.subtitle}</p>
        {shelf.more && (
          <Link
            href={shelf.more.href}
            className="py-1 text-caption font-bold text-accent-gold underline-offset-4 hover:underline"
          >
            {shelf.more.label}
            <span className="sr-only">: {shelf.title}</span>
          </Link>
        )}
      </div>
      <LazyShelf shelf={shelf} />
    </>
  );
}
