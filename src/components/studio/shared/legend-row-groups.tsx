"use client";

import { useState, type ReactNode } from "react";
import { groupRowsByLegend, moveWithinGroup } from "@/lib/studio/legend-groups";
import type { LegendRow } from "@/types/database";
import { CollectionList } from "./collection-list";
import { LegendFilterSelect } from "./legend-select";
import { EmptyPanel } from "./panels";
import { ReorderControls } from "./reorder-controls";

type GroupedRow = { id: string; legend_id: string | null };

function AccordionGroup({
  icon,
  title,
  count,
  defaultOpen,
  children,
}: {
  icon: string;
  title: string;
  count: string;
  defaultOpen: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-2xl border border-edge bg-white/[0.03]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition-colors duration-300 hover:bg-white/[0.04]"
      >
        <span className="flex min-w-0 items-center gap-2 text-sm font-bold text-foreground">
          <span aria-hidden="true">{icon}</span>
          <span className="truncate">{title}</span>
          <span className="shrink-0 text-xs font-normal text-neutral-500">— {count}</span>
        </span>
        <span
          aria-hidden="true"
          className={`shrink-0 text-neutral-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>
      {open && <div className="space-y-3 border-t border-edge p-3 ps-6">{children}</div>}
    </div>
  );
}

/** Rows that belong to a legend: filterable, one collapsible group per legend, reorderable inside it. */
export function LegendRowGroups<Row extends GroupedRow>({
  collection,
  legends,
  icon,
  groupTitle = (legendName) => legendName,
  countLabel,
  emptyMessage,
  emptyFilterMessage,
  renderRow,
}: {
  collection: {
    rows: Row[];
    loading: boolean;
    loadError: string | null;
    load: () => void;
    reorder: (orderedIds: string[]) => Promise<boolean>;
  };
  legends: LegendRow[];
  icon: string;
  groupTitle?: (legendName: string) => string;
  countLabel: (count: number) => string;
  emptyMessage: string;
  emptyFilterMessage: string;
  renderRow: (row: Row, reorderControls: ReactNode) => ReactNode;
}) {
  const [legendId, setLegendId] = useState("");
  const { rows } = collection;
  const visible = legendId ? rows.filter((row) => row.legend_id === legendId) : rows;

  return (
    <>
      <LegendFilterSelect legends={legends} value={legendId} onChange={setLegendId} />
      <CollectionList collection={collection} isEmpty={rows.length === 0} emptyMessage={emptyMessage}>
        {visible.length === 0 && <EmptyPanel message={emptyFilterMessage} />}
        {groupRowsByLegend(visible, legends).map((group) => (
          <AccordionGroup
            key={`${group.legendId ?? "none"}-${Boolean(legendId)}`}
            icon={icon}
            title={groupTitle(group.legendName)}
            count={`${group.rows.length} ${countLabel(group.rows.length)}`}
            defaultOpen={Boolean(legendId)}
          >
            {group.rows.map((row, index) =>
              renderRow(
                row,
                <ReorderControls
                  index={index}
                  total={group.rows.length}
                  onMove={(from, to) =>
                    void collection.reorder(moveWithinGroup(rows, group.rows, from, to))
                  }
                />
              )
            )}
          </AccordionGroup>
        ))}
      </CollectionList>
    </>
  );
}
