import { GlassPanel } from "@/components/studio/shared/panels";
import type { TimelineRow } from "@/types/database";

/** The timeline of the legend picked in the editor, as the public page orders it. */
export function TimelinePreview({ events }: { events: TimelineRow[] }) {
  return (
    <GlassPanel>
      <h2 className="font-heading text-lg font-black text-foreground">معاينة الخط الزمني</h2>
      {events.length === 0 ? (
        <p className="mt-4 text-sm text-neutral-500">أضف أحداثًا لمشاهدة الخط الزمني هنا.</p>
      ) : (
        <div className="relative mt-6 space-y-8 border-s-2 border-accent-gold/30 ps-6">
          {events.map((event) => (
            <div key={event.id} className="relative">
              <span
                className="absolute top-1.5 -start-[31px] h-3 w-3 rounded-full bg-accent-gold shadow-[0_0_12px_rgb(var(--accent-gold-rgb)/0.7)]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-2">
                <span dir="ltr" className="font-heading text-sm font-black text-accent-gold">
                  {event.year}
                </span>
                {event.badge && (
                  <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-micro text-neutral-300">
                    {event.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-bold text-foreground">{event.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">{event.description}</p>
            </div>
          ))}
        </div>
      )}
    </GlassPanel>
  );
}
