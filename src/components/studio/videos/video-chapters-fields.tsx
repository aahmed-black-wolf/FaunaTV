"use client";

import { useFieldArray, type UseFormReturn } from "react-hook-form";
import { DangerButton, GhostButton } from "@/components/studio/shared/buttons";
import { TextInput } from "@/components/studio/shared/field";
import { ReorderControls } from "@/components/studio/shared/reorder-controls";
import type { VideoValues } from "@/lib/schemas/studio/video";

export function VideoChaptersFields({ form }: { form: UseFormReturn<VideoValues> }) {
  const { fields, append, move, remove } = useFieldArray({
    control: form.control,
    name: "chapters",
  });
  const errors = form.formState.errors.chapters;

  return (
    <div className="rounded-2xl border border-edge bg-black/30 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-foreground">فصول الفيديو</p>
        <GhostButton onClick={() => append({ time: "", label: "" })}>+ إضافة فصل</GhostButton>
      </div>
      {fields.length === 0 && (
        <p className="mt-3 text-xs text-neutral-500">
          لا توجد فصول. مثال: 01:20 — بداية المعركة
        </p>
      )}
      <div className="mt-3 space-y-2">
        {fields.map((field, index) => {
          const error = errors?.[index]?.time?.message ?? errors?.[index]?.label?.message;
          return (
            <div key={field.id}>
              <div className="flex items-center gap-2">
                <ReorderControls index={index} total={fields.length} onMove={move} />
                <TextInput
                  dir="ltr"
                  aria-label="وقت الفصل"
                  aria-invalid={Boolean(errors?.[index]?.time)}
                  placeholder="01:20"
                  className="!w-24 shrink-0 text-center"
                  {...form.register(`chapters.${index}.time`)}
                />
                <TextInput
                  aria-label="عنوان الفصل"
                  aria-invalid={Boolean(errors?.[index]?.label)}
                  placeholder="بداية المعركة"
                  {...form.register(`chapters.${index}.label`)}
                />
                <DangerButton
                  onClick={() => remove(index)}
                  className="shrink-0 !px-3"
                  aria-label="حذف الفصل"
                >
                  ✕
                </DangerButton>
              </div>
              {error && <p className="mt-1 text-xs font-semibold text-red-400">{error}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
