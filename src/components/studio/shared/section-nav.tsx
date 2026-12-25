"use client";

export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  return (
    <div className="sticky top-16 z-30 -mx-4 border-b border-edge bg-black/95 px-4 py-3 md:-mx-10 md:px-10">
      <nav className="scrollbar-none flex w-full items-center gap-2 overflow-x-auto" aria-label="أقسام الصفحة">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 rounded-full border border-edge-strong bg-white/5 px-4 py-1.5 text-xs font-semibold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
