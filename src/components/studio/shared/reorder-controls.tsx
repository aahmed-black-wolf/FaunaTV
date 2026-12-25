"use client";

const ARROW_CLASS =
  "rounded px-1.5 text-xs text-neutral-400 transition-colors hover:text-accent-gold disabled:opacity-30";

export function ReorderControls({
  index,
  total,
  onMove,
}: {
  index: number;
  total: number;
  onMove: (from: number, to: number) => void;
}) {
  return (
    <span className="flex shrink-0 flex-col gap-0.5">
      <button
        type="button"
        aria-label="تحريك لأعلى"
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
        className={ARROW_CLASS}
      >
        ▲
      </button>
      <button
        type="button"
        aria-label="تحريك لأسفل"
        disabled={index === total - 1}
        onClick={() => onMove(index, index + 1)}
        className={ARROW_CLASS}
      >
        ▼
      </button>
    </span>
  );
}
