"use client";

export function SegmentedToggle<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div
      role="group"
      className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-edge-strong bg-white/[0.04] p-1"
    >
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={`rounded-full px-3 py-1.5 text-micro font-bold transition-all duration-300 ${
              isActive ? "chip-luxe-active" : "text-neutral-400 hover:text-accent-gold"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
