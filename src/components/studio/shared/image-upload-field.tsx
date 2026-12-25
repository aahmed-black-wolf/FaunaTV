"use client";

import { useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { useController, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { importImage, isExternalImageUrl, uploadImage } from "@/lib/studio/media";
import { ALLOWED_IMAGE_TYPES } from "@/lib/storage";
import { showToast } from "@/state/ui/toast-state";
import { GhostButton } from "./buttons";
import { Field, TextInput } from "./field";

/** An image URL: typed in, uploaded from the computer, or copied from another site on blur. */
export function ImageUploadField<Values extends FieldValues>({
  form,
  name,
  label,
}: {
  form: UseFormReturn<Values>;
  name: Path<Values>;
  label: string;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const {
    field: { ref: inputRef, onChange, onBlur, value: fieldValue },
    fieldState,
  } = useController({ control: form.control, name });
  const value: string = fieldValue ?? "";

  const upload = useMutation({
    mutationFn: uploadImage,
    onSuccess: (url) => {
      onChange(url);
      showToast("success", "تم رفع الصورة بنجاح.");
    },
    onError: (error) => showToast("error", `فشل رفع الصورة: ${error.message}`),
  });
  const copy = useMutation({
    mutationFn: importImage,
    onSuccess: (url) => {
      onChange(url);
      showToast("success", "تم استيراد الصورة إلى مخزن الموقع.");
    },
    onError: (error) => showToast("error", `فشل استيراد الصورة: ${error.message}`),
  });
  const busy = upload.isPending || copy.isPending;

  return (
    <Field label={label} error={fieldState.error?.message}>
      <div className="flex items-center gap-2">
        <TextInput
          type="text"
          dir="ltr"
          ref={inputRef}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={() => {
            onBlur();
            const url = value.trim();
            if (isExternalImageUrl(url)) copy.mutate(url);
          }}
          readOnly={busy}
          aria-invalid={fieldState.invalid}
          placeholder="https://... أو /scarface.png"
        />
        <GhostButton onClick={() => fileInput.current?.click()} disabled={busy} className="shrink-0">
          {upload.isPending ? "جارٍ الرفع..." : copy.isPending ? "جارٍ الاستيراد..." : "رفع صورة ⇪"}
        </GhostButton>
      </div>
      {busy && (
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-accent-gold" />
        </div>
      )}
      {value && (
        <div className="mt-3 h-28 w-full overflow-hidden rounded-xl border border-edge bg-black/40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="معاينة الصورة" className="h-full w-full object-contain" />
        </div>
      )}
      <input
        ref={fileInput}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) upload.mutate(file);
        }}
      />
    </Field>
  );
}
