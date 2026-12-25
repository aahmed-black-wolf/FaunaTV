"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { LocalizationProgressBar } from "@/components/studio/shared/localization-progress";
import { useLegends, useVideos } from "@/hooks/studio/use-collections";
import { useEntityEditor } from "@/hooks/studio/use-entity-editor";
import {
  EMPTY_VIDEO,
  valuesToVideo,
  VIDEO_LOCALIZED_FIELDS,
  videoSchema,
  videoToValues,
} from "@/lib/schemas/studio/video";
import { latestLegendId } from "@/lib/studio/legend-groups";
import { localizedPairs } from "@/lib/studio/localization-status";
import { VideoForm } from "./video-form";
import { VideosList } from "./videos-list";

const resolver = zodResolver(videoSchema);

export function VideosScreen() {
  const videos = useVideos();
  const { rows: legends } = useLegends();

  const latestId = latestLegendId(legends);
  const emptyValues = useMemo(() => ({ ...EMPTY_VIDEO, legend_id: latestId }), [latestId]);
  const editor = useEntityEditor({
    collection: videos,
    resolver,
    emptyValues,
    localizedFields: VIDEO_LOCALIZED_FIELDS,
    toValues: videoToValues,
    toInsert: valuesToVideo,
  });
  const { deletion } = editor;

  return (
    <>
      <LocalizationProgressBar
        pairsPerRow={videos.rows.map((row) => localizedPairs(row, VIDEO_LOCALIZED_FIELDS))}
        className="mb-6"
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <VideosList
          videos={videos}
          legends={legends}
          editingId={editor.editingId}
          onCreate={editor.startCreate}
          onEdit={editor.startEdit}
          onDelete={deletion.ask}
        />
        <VideoForm editor={editor} legends={legends} />
      </div>

      <ConfirmDialog
        open={deletion.target !== null}
        title="حذف الفيديو"
        message={`سيتم حذف "${deletion.target?.title ?? ""}" نهائيًا. هل أنت متأكد؟`}
        onCancel={deletion.cancel}
        onConfirm={deletion.confirm}
      />
    </>
  );
}
