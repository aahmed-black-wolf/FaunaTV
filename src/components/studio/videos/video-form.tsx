"use client";

import { EditorPanel } from "@/components/studio/shared/editor-panel";
import { Field, TextInput } from "@/components/studio/shared/field";
import { SelectField, TextField } from "@/components/studio/shared/form-field";
import { LegendSelect } from "@/components/studio/shared/legend-select";
import { TranslateBar } from "@/components/studio/shared/translate-bar";
import type { EntityEditor } from "@/hooks/studio/use-entity-editor";
import { VIDEO_LOCALIZED_FIELDS, type VideoValues } from "@/lib/schemas/studio/video";
import { getLocalizationStatus, localizedPairs } from "@/lib/studio/localization-status";
import {
  VIDEO_TYPES,
  type LegendRow,
  type LegendVideoInsert,
  type LegendVideoRow,
} from "@/types/database";
import { VideoChaptersFields } from "./video-chapters-fields";
import { VideoLicenseFields } from "./video-license-fields";
import { VideoSourceFields } from "./video-source-fields";

export function VideoForm({
  editor,
  legends,
}: {
  editor: EntityEditor<LegendVideoRow, LegendVideoInsert, VideoValues>;
  legends: LegendRow[];
}) {
  const { form, values, setField } = editor;

  return (
    <EditorPanel
      title={editor.editingId ? "تعديل الفيديو" : "إضافة فيديو جديد"}
      submitLabel="إضافة الفيديو"
      editor={editor}
      localization={getLocalizationStatus(localizedPairs(values, VIDEO_LOCALIZED_FIELDS))}
    >
      <LegendSelect form={form} name="legend_id" legends={legends} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          form={form}
          name="title"
          label="عنوان الفيديو"
          placeholder="ملحمة سكارفيس الوثائقية"
        />
        <SelectField form={form} name="video_type" label="نوع الفيديو">
          {VIDEO_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </SelectField>
        <SelectField form={form} name="audio_lang" label="لغة الصوت">
          <option value="">غير محدد</option>
          <option value="ar">عربي</option>
          <option value="en">إنجليزي فقط — يظهر تنبيه للمشاهد</option>
          <option value="both">عربي وإنجليزي</option>
        </SelectField>
      </div>

      <TranslateBar
        hint="توليد نظير إنجليزي سينمائي لعنوان الفيديو."
        loading={editor.isTranslating}
        onTranslate={() => void editor.translate()}
      />
      <TextField form={form} name="title_en" label="Video title" english />

      <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <TextField
          form={form}
          name="duration"
          label="المدة (مثال 12:34)"
          dir="ltr"
          placeholder="12:34"
          className="text-center"
        />
        <Field label="ترتيب العرض">
          <TextInput
            dir="ltr"
            readOnly
            value={editor.displayOrder}
            className="text-center opacity-60"
            title="يُدار الترتيب من أسهم القائمة"
          />
        </Field>
      </div>

      <VideoSourceFields key={editor.editingId ?? "new"} form={form} values={values} />
      <VideoLicenseFields
        form={form}
        cleared={values.license_cleared}
        onClearedChange={(cleared) => setField("license_cleared", cleared)}
      />
      <VideoChaptersFields form={form} />
    </EditorPanel>
  );
}
