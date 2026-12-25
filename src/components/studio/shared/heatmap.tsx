import { Fragment } from "react";

const DOW_LABELS = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];

export type HeatmapCell = { dow: number; hour: number; count: number };

export function Heatmap({ data }: { data: HeatmapCell[] }) {
  if (data.length === 0) {
    return <p className="py-8 text-center text-xs text-neutral-500">لا توجد بيانات كافية بعد لعرض خريطة الحرارة.</p>;
  }

  const max = Math.max(...data.map((d) => d.count), 1);
  const grid = new Map<string, number>();
  for (const d of data) grid.set(`${d.dow}-${d.hour}`, d.count);

  return (
    <div dir="ltr" className="scrollbar-none overflow-x-auto">
      <div className="inline-grid gap-1" style={{ gridTemplateColumns: "auto repeat(24, minmax(14px, 1fr))" }}>
        <div />
        {Array.from({ length: 24 }).map((_, h) => (
          <div key={h} className="text-center text-nano text-neutral-500">
            {h % 3 === 0 ? h : ""}
          </div>
        ))}
        {DOW_LABELS.map((label, dow) => (
          <Fragment key={dow}>
            <div className="whitespace-nowrap pe-2 text-nano font-semibold text-neutral-400">{label}</div>
            {Array.from({ length: 24 }).map((_, hour) => {
              const count = grid.get(`${dow}-${hour}`) ?? 0;
              const intensity = count / max;
              return (
                <div
                  key={hour}
                  title={`${label} ${hour}:00 — ${count}`}
                  className="aspect-square rounded-[3px]"
                  style={{ background: `rgb(var(--accent-gold-rgb) / ${0.08 + intensity * 0.85})` }}
                />
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
