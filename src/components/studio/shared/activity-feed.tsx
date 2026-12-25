const KIND_DOT_COLOR: Record<string, string> = {
  legend_view: "bg-accent-gold",
  chapter_read: "bg-sky-300",
  video_watch: "bg-violet-300",
  search: "bg-emerald-300",
};

export type ActivityFeedItem = { kind: string; label: string; occurred_at: string };

export function ActivityFeed({ items }: { items: ActivityFeedItem[] }) {
  if (items.length === 0) {
    return <p className="py-8 text-center text-xs text-neutral-500">لا يوجد نشاط بعد.</p>;
  }
  return (
    <ul className="scrollbar-none max-h-[420px] space-y-1 overflow-y-auto">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-white/[0.03]"
        >
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${KIND_DOT_COLOR[item.kind] ?? "bg-neutral-500"}`} />
          <span className="min-w-0 flex-1 truncate text-xs text-neutral-300">{item.label}</span>
          <span dir="ltr" className="shrink-0 text-nano text-neutral-500">
            {new Date(item.occurred_at).toLocaleTimeString("ar", { hour: "2-digit", minute: "2-digit" })}
          </span>
        </li>
      ))}
    </ul>
  );
}
