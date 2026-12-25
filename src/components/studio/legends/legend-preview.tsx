import { parseStats, type LegendValues } from "@/lib/schemas/studio/legend";

export function LegendPreview({
  legend,
  categoryLabel,
}: {
  legend: LegendValues;
  categoryLabel: string;
}) {
  const stats = Object.entries(parseStats(legend.statsText) ?? {});
  return (
    <div className="mt-6 rounded-2xl border border-edge bg-background/80 p-5">
      <p className="mb-3 text-xs font-bold text-neutral-500">معاينة حية</p>
      <div className="rounded-2xl border border-accent-gold/40 p-5">
        <div className="flex items-center justify-between gap-3">
          {legend.badge && (
            <span
              dir="ltr"
              className="rounded-full border border-edge bg-white/5 px-3 py-1 font-heading text-micro font-bold text-neutral-200"
            >
              {legend.badge}
            </span>
          )}
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-neutral-400">
            {categoryLabel}
          </span>
        </div>
        {legend.card_image_url && (
          <div className="relative mx-auto mt-4 h-36 overflow-hidden rounded-xl border border-edge-hairline">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={legend.card_image_url}
              alt="معاينة البطاقة"
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <h3 className="mt-4 font-heading text-xl font-black text-foreground">
          {legend.name || "اسم الأسطورة"}
        </h3>
        <p className="mt-1 text-sm font-semibold text-accent-gold">
          {legend.title || "العنوان الرئيسي"}
        </p>
        {legend.quote && (
          <blockquote className="mt-3 border-s-2 border-edge-strong ps-3 text-sm leading-relaxed text-accent-gold italic">
            &laquo;{legend.quote}&raquo;
          </blockquote>
        )}
        {legend.desc_text && (
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">{legend.desc_text}</p>
        )}
        {stats.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {stats.map(([label, value]) => (
              <span
                key={label}
                className="rounded-full bg-white/5 px-3 py-1 text-xs text-neutral-300"
              >
                {label}: <b className="text-accent-gold">{value}</b>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
