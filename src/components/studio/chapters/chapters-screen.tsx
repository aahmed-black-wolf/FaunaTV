"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { GhostButton } from "@/components/studio/shared/buttons";
import { ListHeader } from "@/components/studio/shared/collection-list";
import { EditorPanel } from "@/components/studio/shared/editor-panel";
import { EntityRow } from "@/components/studio/shared/entity-row";
import { TextAreaField, TextField } from "@/components/studio/shared/form-field";
import { ImageUploadField } from "@/components/studio/shared/image-upload-field";
import { LegendRowGroups } from "@/components/studio/shared/legend-row-groups";
import { LegendSelect } from "@/components/studio/shared/legend-select";
import { LocalizationBadge } from "@/components/studio/shared/localization-badge";
import { LocalizationProgressBar } from "@/components/studio/shared/localization-progress";
import { GlassPanel } from "@/components/studio/shared/panels";
import { TranslateBar } from "@/components/studio/shared/translate-bar";
import { useChapters, useLegends } from "@/hooks/studio/use-collections";
import { useEntityEditor } from "@/hooks/studio/use-entity-editor";
import {
  CHAPTER_LOCALIZED_FIELDS,
  chapterSchema,
  chapterToValues,
  EMPTY_CHAPTER,
  valuesToChapter,
} from "@/lib/schemas/studio/chapter";
import { latestLegendId } from "@/lib/studio/legend-groups";
import { getLocalizationStatus, localizedPairs } from "@/lib/studio/localization-status";
import { ChapterPreview } from "./chapter-preview";

const resolver = zodResolver(chapterSchema);

export function ChaptersScreen() {
  const chapters = useChapters();
  const { rows: legends } = useLegends();
  const [showPreview, setShowPreview] = useState(true);

  const latestId = latestLegendId(legends);
  const emptyValues = useMemo(() => ({ ...EMPTY_CHAPTER, legend_id: latestId }), [latestId]);
  const editor = useEntityEditor({
    collection: chapters,
    resolver,
    emptyValues,
    localizedFields: CHAPTER_LOCALIZED_FIELDS,
    toValues: chapterToValues,
    toInsert: valuesToChapter,
  });
  const { form, values, deletion } = editor;

  return (
    <>
      <LocalizationProgressBar
        pairsPerRow={chapters.rows.map((row) => localizedPairs(row, CHAPTER_LOCALIZED_FIELDS))}
        className="mb-6"
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <GlassPanel>
          <ListHeader
            title="الفصول الروائية"
            createLabel="+ فصل جديد"
            onCreate={editor.startCreate}
          />
          <div className="mt-5">
            <LegendRowGroups
              collection={chapters}
              legends={legends}
              icon="📖"
              countLabel={(count) => (count === 1 ? "فصل" : "فصول")}
              emptyMessage="لا توجد فصول بعد. اكتب أول فصل من المحرر المجاور."
              emptyFilterMessage="لا توجد فصول لهذه الأسطورة."
              renderRow={(row, reorderControls) => (
                <EntityRow
                  key={row.id}
                  title={row.title}
                  selected={editor.editingId === row.id}
                  onEdit={() => editor.startEdit(row)}
                  onDelete={() => deletion.ask(row)}
                  leading={
                    <>
                      {reorderControls}
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent-gold/30 bg-accent-gold/10 font-heading text-sm font-black text-accent-gold">
                        {row.chapter_number}
                      </span>
                    </>
                  }
                  badges={
                    <LocalizationBadge
                      status={getLocalizationStatus(localizedPairs(row, CHAPTER_LOCALIZED_FIELDS))}
                    />
                  }
                />
              )}
            />
          </div>
        </GlassPanel>

        <EditorPanel
          title={editor.editingId ? "تعديل الفصل" : "كتابة فصل جديد"}
          submitLabel="إنشاء الفصل"
          editor={editor}
          localization={getLocalizationStatus(localizedPairs(values, CHAPTER_LOCALIZED_FIELDS))}
          headerAction={
            <GhostButton onClick={() => setShowPreview((shown) => !shown)}>
              {showPreview ? "إخفاء المعاينة" : "عرض المعاينة"}
            </GhostButton>
          }
          preview={showPreview && <ChapterPreview chapter={values} />}
        >
          <div className="grid gap-4 sm:grid-cols-[110px_1fr]">
            <TextField
              form={form}
              name="chapter_number"
              label="رقم الفصل"
              type="number"
              min={1}
              className="text-center"
            />
            <TextField
              form={form}
              name="title"
              label="عنوان الفصل"
              placeholder="الفصل الأول: ميلاد ملك"
            />
          </div>
          <LegendSelect form={form} name="legend_id" legends={legends} />
          <TextAreaField
            form={form}
            name="content"
            label="نص الفصل"
            className="min-h-48 font-sans text-base"
            placeholder="اكتب الرواية هنا... يدعم فقرات متعددة بأسطر فارغة."
          />
          <TextAreaField
            form={form}
            name="quote"
            label="اقتباس الفصل (اختياري)"
            className="min-h-16"
          />
          <ImageUploadField form={form} name="image_url" label="صورة الفصل (اختياري)" />

          <TranslateBar
            hint="توليد نظير إنجليزي سينمائي لعنوان الفصل ونصه واقتباسه."
            loading={editor.isTranslating}
            onTranslate={() => void editor.translate()}
          />
          <TextField form={form} name="title_en" label="Chapter title" english />
          <TextAreaField
            form={form}
            name="content_en"
            label="Chapter text"
            english
            className="min-h-48 font-sans text-base"
          />
          <TextAreaField
            form={form}
            name="quote_en"
            label="Chapter quote"
            english
            className="min-h-16"
          />
        </EditorPanel>
      </div>

      <ConfirmDialog
        open={deletion.target !== null}
        title="حذف الفصل"
        message={`سيتم حذف الفصل "${deletion.target?.title ?? ""}" نهائيًا. هل أنت متأكد؟`}
        onCancel={deletion.cancel}
        onConfirm={deletion.confirm}
      />
    </>
  );
}
