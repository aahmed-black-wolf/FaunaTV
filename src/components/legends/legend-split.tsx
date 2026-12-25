/** The page's reading grid: a heading that stays in view, and the text it belongs to beside it. */
export function LegendSplit({ aside, children }: { aside: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="page-container grid gap-x-16 gap-y-7 lg:grid-cols-[18.5rem_minmax(0,50rem)] xl:gap-x-24">
      <div className="lg:sticky lg:top-10 lg:self-start">{aside}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
