"use client";

import { CollectionList, ListHeader } from "@/components/studio/shared/collection-list";
import { EntityRow } from "@/components/studio/shared/entity-row";
import { LocalizationBadge } from "@/components/studio/shared/localization-badge";
import { GlassPanel } from "@/components/studio/shared/panels";
import { ReorderControls } from "@/components/studio/shared/reorder-controls";
import type { AdminCollection } from "@/hooks/studio/use-admin-collection";
import { videoThumbnail } from "@/lib/catalog/video-source";
import { VIDEO_LOCALIZED_FIELDS } from "@/lib/schemas/studio/video";
import { legendNameOf, moveItem } from "@/lib/studio/legend-groups";
import { getLocalizationStatus, localizedPairs } from "@/lib/studio/localization-status";
import {
  normalizeChapters,
  type LegendRow,
  type LegendVideoInsert,
  type LegendVideoRow,
} from "@/types/database";

function Thumbnail({ video }: { video: LegendVideoRow }) {
  const url = videoThumbnail(video.source_url ?? video.youtube_url, video.poster_url);
  return (
    <span className="h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-edge bg-black/40">
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" loading="lazy" className="h-full w-full object-cover" />
      )}
    </span>
  );
}

function LicenseBadge({ cleared }: { cleared: boolean }) {
  return (
    <span
      title={cleared ? "الحقوق مُقرّة" : "لم يُسجَّل أساس الحقوق لهذا الفيلم بعد"}
      className={`shrink-0 rounded-full border px-2 py-0.5 text-nano font-bold ${
        cleared
          ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
          : "border-amber-400/30 bg-amber-500/10 text-amber-300"
      }`}
    >
      {cleared ? "مُرخّص" : "بلا إقرار"}
    </span>
  );
}

export function VideosList({
  videos,
  legends,
  editingId,
  onCreate,
  onEdit,
  onDelete,
}: {
  videos: AdminCollection<LegendVideoRow, LegendVideoInsert>;
  legends: LegendRow[];
  editingId: string | null;
  onCreate: () => void;
  onEdit: (row: LegendVideoRow) => void;
  onDelete: (row: LegendVideoRow) => void;
}) {
  const { rows } = videos;
  const ids = rows.map((row) => row.id);

  return (
    <GlassPanel>
      <ListHeader title="مكتبة الفيديوهات" createLabel="+ فيديو جديد" onCreate={onCreate} />
      <CollectionList
        collection={videos}
        isEmpty={rows.length === 0}
        emptyMessage="لا توجد فيديوهات بعد."
      >
        {rows.map((row, index) => (
          <EntityRow
            key={row.id}
            title={row.title}
            subtitle={`${row.video_type} · ${legendNameOf(legends, row.legend_id)} · ${normalizeChapters(row.chapters).items.length} فصول`}
            selected={editingId === row.id}
            onEdit={() => onEdit(row)}
            onDelete={() => onDelete(row)}
            leading={
              <>
                <ReorderControls
                  index={index}
                  total={rows.length}
                  onMove={(from, to) => void videos.reorder(moveItem(ids, from, to))}
                />
                <Thumbnail video={row} />
              </>
            }
            badges={
              <>
                <LicenseBadge cleared={row.license_cleared ?? false} />
                <LocalizationBadge
                  status={getLocalizationStatus(localizedPairs(row, VIDEO_LOCALIZED_FIELDS))}
                />
              </>
            }
          />
        ))}
      </CollectionList>
    </GlassPanel>
  );
}
