"use client";

import { useState } from "react";
import { CollectionList, ListHeader } from "@/components/studio/shared/collection-list";
import { EntityRow } from "@/components/studio/shared/entity-row";
import { LocalizationBadge } from "@/components/studio/shared/localization-badge";
import { EmptyPanel, GlassPanel } from "@/components/studio/shared/panels";
import type { Category } from "@/lib/catalog/categories";
import { legendPairs } from "@/lib/schemas/studio/legend";
import { categoryName } from "@/lib/studio/category-name";
import { getLocalizationStatus } from "@/lib/studio/localization-status";
import type { LegendRow } from "@/types/database";
import { IncompleteBadge, PremiumTag, TierChip } from "./legend-badges";

type Tier = "all" | "premium" | "free";

const EMPTY_TIER_MESSAGES: Record<Tier, string> = {
  all: "",
  premium: "لا يوجد محتوى مميز بعد. فعّل «محتوى مميز» على أي أسطورة لتظهر هنا.",
  free: "كل المحتوى مميز حاليًا — لا توجد أساطير مجانية.",
};

export function LegendsList({
  legends,
  list,
  categories,
  editingId,
  missingParts,
  onCreate,
  onEdit,
  onDelete,
}: {
  legends: LegendRow[];
  list: { loading: boolean; loadError: string | null; load: () => void };
  categories: Category[];
  editingId: string | null;
  missingParts: (legendId: string) => string[];
  onCreate: () => void;
  onEdit: (row: LegendRow) => void;
  onDelete: (row: LegendRow) => void;
}) {
  const [tier, setTier] = useState<Tier>("all");
  const byTier: Record<Tier, LegendRow[]> = {
    all: legends,
    premium: legends.filter((row) => row.is_premium),
    free: legends.filter((row) => !row.is_premium),
  };
  const visible = byTier[tier];

  const chip = (id: Tier, label: string, tone?: "gold") => (
    <TierChip
      label={label}
      count={byTier[id].length}
      active={tier === id}
      onClick={() => setTier(id)}
      tone={tone}
    />
  );

  return (
    <GlassPanel>
      <ListHeader title="الأساطير المسجلة" createLabel="+ أسطورة جديدة" onCreate={onCreate} />
      <div className="mt-4 flex flex-wrap gap-2">
        {chip("all", "الكل")}
        {chip("premium", "مميز", "gold")}
        {chip("free", "مجاني")}
      </div>

      <CollectionList
        collection={list}
        isEmpty={legends.length === 0}
        emptyMessage="لا توجد أساطير بعد. أنشئ أول أسطورة من النموذج المجاور."
      >
        {visible.length === 0 && <EmptyPanel message={EMPTY_TIER_MESSAGES[tier]} />}
        {visible.map((row) => (
          <EntityRow
            key={row.id}
            title={row.name}
            subtitle={`${categoryName(categories, row.category)} · ${row.slug}`}
            selected={editingId === row.id}
            highlighted={row.is_premium}
            onEdit={() => onEdit(row)}
            onDelete={() => onDelete(row)}
            leading={
              <span
                className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-edge bg-black/40"
                aria-hidden="true"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.card_image_url}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </span>
            }
            badges={
              <>
                {row.is_premium && <PremiumTag />}
                <IncompleteBadge missing={missingParts(row.id)} />
                <LocalizationBadge status={getLocalizationStatus(legendPairs(row))} />
              </>
            }
          />
        ))}
      </CollectionList>
    </GlassPanel>
  );
}
