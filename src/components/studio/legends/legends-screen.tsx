"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { LocalizationProgressBar } from "@/components/studio/shared/localization-progress";
import { useCategories } from "@/hooks/studio/use-categories";
import { useChapters, useLegends, useVideos } from "@/hooks/studio/use-collections";
import { useEntityEditor } from "@/hooks/studio/use-entity-editor";
import { useLegendWorldLinks } from "@/hooks/studio/use-legend-world-links";
import {
  EMPTY_LEGEND,
  LEGEND_LOCALIZED_FIELDS,
  legendPairs,
  legendSchema,
  legendToValues,
  valuesToLegend,
} from "@/lib/schemas/studio/legend";
import { LegendForm } from "./legend-form";
import { LegendsList } from "./legends-list";

const resolver = zodResolver(legendSchema);

export function LegendsScreen() {
  const legends = useLegends();
  const chapters = useChapters();
  const videos = useVideos();
  const categories = useCategories();
  const worldLinks = useLegendWorldLinks();

  const editor = useEntityEditor({
    collection: legends,
    resolver,
    emptyValues: EMPTY_LEGEND,
    localizedFields: LEGEND_LOCALIZED_FIELDS,
    toValues: (row) => legendToValues(row, worldLinks.worldIdsOf(row.id)),
    toInsert: valuesToLegend,
    afterSave: (id, values) => worldLinks.replaceForLegend(id, values.world_ids),
  });
  const { deletion } = editor;

  // Editing before the world links arrive would show the legend with no worlds.
  const list = {
    loading: legends.loading || worldLinks.loading,
    loadError: legends.loadError ?? worldLinks.loadError,
    load: () => {
      legends.load();
      worldLinks.load();
    },
  };

  const missingParts = (legendId: string) => {
    const missing: string[] = [];
    if (!chapters.loading && !chapters.rows.some((row) => row.legend_id === legendId)) {
      missing.push("فصل روائي");
    }
    if (!videos.loading && !videos.rows.some((row) => row.legend_id === legendId)) {
      missing.push("فيديو");
    }
    return missing;
  };

  return (
    <>
      <LocalizationProgressBar pairsPerRow={legends.rows.map(legendPairs)} className="mb-6" />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <LegendsList
          legends={legends.rows}
          list={list}
          categories={categories}
          editingId={editor.editingId}
          missingParts={missingParts}
          onCreate={editor.startCreate}
          onEdit={editor.startEdit}
          onDelete={deletion.ask}
        />
        <LegendForm editor={editor} categories={categories} />
      </div>

      <ConfirmDialog
        open={deletion.target !== null}
        title="حذف الأسطورة"
        message={`سيتم حذف "${deletion.target?.name ?? ""}" نهائيًا مع تعذر التراجع. هل أنت متأكد؟`}
        onCancel={deletion.cancel}
        onConfirm={deletion.confirm}
      />
    </>
  );
}
