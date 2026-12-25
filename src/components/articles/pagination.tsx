import { Link } from "@/components/ui/link";

const WINDOW = 2;

function pageNumbers(page: number, totalPages: number): Array<number | "gap"> {
  if (totalPages <= 9) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const out: Array<number | "gap"> = [1];
  const start = Math.max(2, page - WINDOW);
  const end = Math.min(totalPages - 1, page + WINDOW);
  if (start > 2) out.push("gap");
  for (let n = start; n <= end; n++) out.push(n);
  if (end < totalPages - 1) out.push("gap");
  out.push(totalPages);
  return out;
}

export function Pagination({
  page,
  totalPages,
  basePath,
  labels,
  extraQuery,
}: {
  page: number;
  totalPages: number;
  basePath: string;
  labels: { previous: string; next: string; status: string };
  extraQuery?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  const extra = Object.entries(extraQuery ?? {}).filter(
    (entry): entry is [string, string] => Boolean(entry[1])
  );

  const href = (n: number) => {
    const params = new URLSearchParams(extra);
    if (n > 1) params.set("page", String(n));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <nav aria-label={labels.status} className="mt-14">
      <div className="glass-luxe flex items-center justify-between gap-4 rounded-full p-2">
        {page > 1 ? (
          <Link
            href={href(page - 1)}
            rel="prev"
            className="btn-ghost-luxe rounded-full px-6 py-2.5 text-sm font-bold transition-colors"
          >
            {labels.previous}
          </Link>
        ) : (
          <span />
        )}

        <span className="text-xs font-semibold tracking-[0.2em] text-accent-gold/80">{labels.status}</span>

        {page < totalPages ? (
          <Link
            href={href(page + 1)}
            rel="next"
            className="btn-ghost-luxe rounded-full px-6 py-2.5 text-sm font-bold transition-colors"
          >
            {labels.next}
          </Link>
        ) : (
          <span />
        )}
      </div>

      <ol className="mt-5 flex flex-wrap items-center justify-center gap-2" dir="ltr">
        {pageNumbers(page, totalPages).map((n, i) =>
          n === "gap" ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-neutral-500">
              …
            </li>
          ) : (
            <li key={n}>
              {n === page ? (
                <span
                  aria-current="page"
                  className="chip-luxe-active inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-bold"
                >
                  {n}
                </span>
              ) : (
                <Link
                  href={href(n)}
                  className="chip-luxe inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors"
                >
                  {n}
                </Link>
              )}
            </li>
          )
        )}
      </ol>
    </nav>
  );
}
