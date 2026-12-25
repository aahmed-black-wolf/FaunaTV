"use client";

import type { ReactNode } from "react";
import type { LocalizationStatus } from "@/lib/studio/localization-status";
import { GhostButton, GoldButton } from "./buttons";
import { LocalizationBadge } from "./localization-badge";
import { GlassPanel } from "./panels";

type EditorPanelProps = {
  title: string;
  submitLabel: string;
  editor: {
    editingId: string | null;
    isDirty: boolean;
    isSaving: boolean;
    isTranslating?: boolean;
    startCreate: () => void;
    save: (event: React.FormEvent) => Promise<void>;
  };
  localization?: LocalizationStatus;
  headerAction?: ReactNode;
  /** Shown between the fields and the save button. */
  preview?: ReactNode;
  children: ReactNode;
};

export function EditorPanel({
  title,
  submitLabel,
  editor,
  localization,
  headerAction,
  preview,
  children,
}: EditorPanelProps) {
  return (
    <GlassPanel>
      <form noValidate onSubmit={(event) => void editor.save(event)}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-black text-foreground">
            {title}
            {editor.isDirty && (
              <span className="ms-2 text-xs font-semibold text-amber-400">
                • تغييرات غير محفوظة
              </span>
            )}
          </h2>
          <div className="flex items-center gap-3">
            {localization && <LocalizationBadge status={localization} />}
            {headerAction}
          </div>
        </div>

        <div className="mt-5 space-y-4">{children}</div>
        {preview}

        <div className="mt-6 flex items-center justify-end gap-3">
          {editor.editingId && (
            <GhostButton onClick={editor.startCreate}>إلغاء التعديل</GhostButton>
          )}
          <GoldButton type="submit" disabled={editor.isSaving || editor.isTranslating}>
            {editor.isSaving ? "جارٍ الحفظ..." : editor.editingId ? "حفظ التعديلات" : submitLabel}
          </GoldButton>
        </div>
      </form>
    </GlassPanel>
  );
}
