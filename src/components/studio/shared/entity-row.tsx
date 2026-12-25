"use client";

import type { ReactNode } from "react";
import { DangerButton, GhostButton } from "./buttons";

export function EntityRow({
  title,
  subtitle,
  leading,
  badges,
  selected,
  highlighted = false,
  onEdit,
  onDelete,
}: {
  title: string;
  subtitle?: ReactNode;
  leading?: ReactNode;
  badges?: ReactNode;
  selected: boolean;
  highlighted?: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const tone = selected
    ? "border-accent-gold/50 bg-accent-gold/5"
    : highlighted
      ? "border-accent-gold/25 bg-accent-gold/[0.04] hover:border-accent-gold/45"
      : "border-edge bg-white/[0.03] hover:border-edge-strong";

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border p-3 transition-colors duration-300 ${tone}`}
    >
      {leading}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-foreground">{title}</p>
        {subtitle && <p className="truncate text-xs text-neutral-500">{subtitle}</p>}
      </div>
      {badges}
      <GhostButton onClick={onEdit}>تعديل</GhostButton>
      <DangerButton onClick={onDelete}>حذف</DangerButton>
    </div>
  );
}
