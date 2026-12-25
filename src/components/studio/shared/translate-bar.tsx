"use client";

import { AiGenerateButton } from "./buttons";

export function TranslateBar({
  title,
  hint,
  loading,
  onTranslate,
}: {
  title?: string;
  hint: string;
  loading: boolean;
  onTranslate: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
      <div>
        {title && <p className="mb-1 text-sm font-bold text-foreground">{title}</p>}
        <p className="text-xs text-neutral-400">
          {loading ? "جارٍ توليد الترجمة الإنجليزية..." : hint}
        </p>
      </div>
      <AiGenerateButton loading={loading} onClick={onTranslate} className="shrink-0" />
    </div>
  );
}
