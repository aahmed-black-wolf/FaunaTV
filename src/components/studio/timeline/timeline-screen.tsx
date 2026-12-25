"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { ListHeader } from "@/components/studio/shared/collection-list";
import { EditorPanel } from "@/components/studio/shared/editor-panel";
import { EntityRow } from "@/components/studio/shared/entity-row";
import { TextAreaField, TextField } from "@/components/studio/shared/form-field";
import { LegendRowGroups } from "@/components/studio/shared/legend-row-groups";
import { LegendSelect } from "@/components/studio/shared/legend-select";
import { LocalizationBadge } from "@/components/studio/shared/localization-badge";
import { LocalizationProgressBar } from "@/components/studio/shared/localization-progress";
import { GlassPanel } from "@/components/studio/shared/panels";
import { TranslateBar } from "@/components/studio/shared/translate-bar";
import { useLegends, useTimeline } from "@/hooks/studio/use-collections";
import { useEntityEditor } from "@/hooks/studio/use-entity-editor";
import {
  EMPTY_TIMELINE_EVENT,
  TIMELINE_LOCALIZED_FIELDS,
  timelineEventSchema,
  timelineEventToValues,
  valuesToTimelineEvent,
} from "@/lib/schemas/studio/timeline-event";
import { latestLegendId } from "@/lib/studio/legend-groups";
import { getLocalizationStatus, localizedPairs } from "@/lib/studio/localization-status";
import { TimelinePreview } from "./timeline-preview";

const resolver = zodResolver(timelineEventSchema);

export function TimelineScreen() {
  const timeline = useTimeline();
  const { rows: legends } = useLegends();

  const latestId = latestLegendId(legends);
  const emptyValues = useMemo(() => ({ ...EMPTY_TIMELINE_EVENT, legend_id: latestId }), [latestId]);
  const editor = useEntityEditor({
    collection: timeline,
    resolver,
    emptyValues,
    localizedFields: TIMELINE_LOCALIZED_FIELDS,
    toValues: timelineEventToValues,
    toInsert: valuesToTimelineEvent,
  });
  const { form, values, deletion } = editor;

  return (
    <>
      <LocalizationProgressBar
        pairsPerRow={timeline.rows.map((row) => localizedPairs(row, TIMELINE_LOCALIZED_FIELDS))}
        className="mb-6"
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <GlassPanel>
          <ListHeader title="الخط الزمني" createLabel="+ حدث جديد" onCreate={editor.startCreate} />
          <div className="mt-5">
            <LegendRowGroups
              collection={timeline}
              legends={legends}
              icon="🕒"
              groupTitle={(legendName) => `الخط الزمني: ${legendName}`}
              countLabel={(count) => (count === 1 ? "حدث" : "أحداث")}
              emptyMessage="لا توجد أحداث بعد."
              emptyFilterMessage="لا توجد أحداث لهذه الأسطورة."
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
                      <span
                        dir="ltr"
                        className="shrink-0 rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 font-heading text-xs font-black text-accent-gold"
                      >
                        {row.year}
                      </span>
                    </>
                  }
                  badges={
                    <LocalizationBadge
                      status={getLocalizationStatus(localizedPairs(row, TIMELINE_LOCALIZED_FIELDS))}
                    />
                  }
                />
              )}
            />
          </div>
        </GlassPanel>

        <div className="space-y-6">
          <EditorPanel
            title={editor.editingId ? "تعديل الحدث" : "إضافة حدث زمني"}
            submitLabel="إضافة الحدث"
            editor={editor}
            localization={getLocalizationStatus(localizedPairs(values, TIMELINE_LOCALIZED_FIELDS))}
          >
            <LegendSelect form={form} name="legend_id" legends={legends} />
            <div className="grid gap-4 sm:grid-cols-[110px_1fr]">
              <TextField
                form={form}
                name="year"
                label="السنة"
                dir="ltr"
                placeholder="2012"
                className="text-center"
              />
              <TextField
                form={form}
                name="title"
                label="عنوان الحدث"
                placeholder="معركة العرش الكبرى"
              />
            </div>
            <TextAreaField form={form} name="description" label="الوصف" />
            <TextField
              form={form}
              name="badge"
              label="الشارة (اختياري)"
              placeholder="⚔️ معركة فاصلة"
            />

            <TranslateBar
              hint="توليد نظير إنجليزي سينمائي لعنوان الحدث ووصفه وشارته."
              loading={editor.isTranslating}
              onTranslate={() => void editor.translate()}
            />
            <TextField form={form} name="title_en" label="Event title" english />
            <TextAreaField form={form} name="description_en" label="Description" english />
            <TextField form={form} name="badge_en" label="Badge (optional)" english />
          </EditorPanel>

          <TimelinePreview
            events={timeline.rows.filter((row) => (row.legend_id ?? "") === values.legend_id)}
          />
        </div>
      </div>

      <ConfirmDialog
        open={deletion.target !== null}
        title="حذف الحدث"
        message={`سيتم حذف حدث "${deletion.target?.title ?? ""}" نهائيًا. هل أنت متأكد؟`}
        onCancel={deletion.cancel}
        onConfirm={deletion.confirm}
      />
    </>
  );
}
