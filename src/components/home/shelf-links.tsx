import { Link } from "@/components/ui/link";
import type { HomeShelf, HomeShelfItem } from "@/lib/home/shelf";

/** Rows load with JavaScript. Without it, visitors and crawlers still get every link as plain text. */
export function ShelfLinks({ rows }: { rows: { shelf: HomeShelf; items: HomeShelfItem[] }[] }) {
  return (
    <noscript>
      <div className="page-container pb-10">
        {rows.map(({ shelf, items }) => (
          <section key={shelf.id} className="mt-6">
            <h2 className="font-bold text-white">{shelf.title}</h2>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-body text-neutral-300">
              {items.map((item) => (
                <li key={item.id}>
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </noscript>
  );
}
