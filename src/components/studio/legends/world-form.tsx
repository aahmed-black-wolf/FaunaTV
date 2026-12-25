"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { AiGenerateButton, GhostButton, GoldButton } from "@/components/studio/shared/buttons";
import { TextField } from "@/components/studio/shared/form-field";
import { ImageUploadField } from "@/components/studio/shared/image-upload-field";
import { LocalizationBadge } from "@/components/studio/shared/localization-badge";
import type { AdminCollection } from "@/hooks/studio/use-admin-collection";
import { useAiTranslation } from "@/hooks/studio/use-ai-translation";
import {
  valuesToWorld,
  WORLD_LOCALIZED_FIELDS,
  worldSchema,
  worldToValues,
  type WorldValues,
} from "@/lib/schemas/studio/world";
import { getLocalizationStatus, localizedPairs } from "@/lib/studio/localization-status";
import type { WorldInsert, WorldRow } from "@/types/database";

/** Creates or edits a world. It sits inside the legend form, so it cannot be a <form> itself. */
export function WorldForm({
  world,
  initialName,
  worlds,
  onCancel,
  onSaved,
}: {
  world: WorldRow | null;
  initialName: string;
  worlds: AdminCollection<WorldRow, WorldInsert>;
  onCancel: () => void;
  onSaved: (worldId: string) => void;
}) {
  const form = useForm<WorldValues>({
    resolver: zodResolver(worldSchema),
    defaultValues: world
      ? worldToValues(world)
      : { name: initialName, name_en: "", cover_image_url: "" },
  });
  const values = useWatch({ control: form.control }) as WorldValues;
  const translation = useAiTranslation();
  const isSaving = form.formState.isSubmitting;
  const isBusy = isSaving || translation.isPending;

  const save = form.handleSubmit(async (submitted) => {
    const insert = valuesToWorld(submitted);
    const id = world
      ? (await worlds.update(world.id, insert)) && world.id
      : (await worlds.create(insert))?.id;
    if (id) onSaved(id);
  });

  const translate = () =>
    translation.mutate(
      { texts: [{ key: "name", value: values.name.trim() }] },
      {
        onSuccess: ({ texts }) => {
          if (texts.name) form.setValue("name_en", texts.name, { shouldDirty: true });
        },
      }
    );

  return (
    <div
      className="space-y-3"
      onKeyDown={(event) => {
        if (event.key !== "Enter" || !(event.target instanceof HTMLInputElement)) return;
        event.preventDefault();
        if (!isBusy) void save();
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold text-neutral-300">{world ? "تعديل عالم" : "عالم جديد"}</p>
        <LocalizationBadge
          status={getLocalizationStatus(localizedPairs(values, WORLD_LOCALIZED_FIELDS))}
        />
      </div>
      <TextField form={form} name="name" label="اسم العالم" placeholder="مثال: مملكة الأسود" />
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <TextField form={form} name="name_en" label="World name" english />
        </div>
        <AiGenerateButton
          loading={translation.isPending}
          onClick={translate}
          disabled={!values.name.trim()}
          className="shrink-0 !px-3 !py-2.5 text-xs"
        />
      </div>
      <ImageUploadField form={form} name="cover_image_url" label="صورة الغلاف (اختياري)" />
      {!world && (
        <p className="text-xs text-neutral-500">
          إن لم تُرفع صورة، ستُستخدم صورة بطاقة أول أسطورة تُضاف لهذا العالم تلقائيًا.
        </p>
      )}
      <div className="flex items-center justify-end gap-2">
        <GhostButton onClick={onCancel}>إلغاء</GhostButton>
        <GoldButton onClick={() => void save()} disabled={isBusy}>
          {isSaving ? "جارٍ الحفظ..." : world ? "حفظ التعديلات" : "إنشاء"}
        </GoldButton>
      </div>
    </div>
  );
}
