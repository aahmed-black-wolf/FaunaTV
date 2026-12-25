"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteRow,
  fetchRows,
  insertRow,
  saveOrder,
  updateRow,
  type SortOrder,
} from "@/lib/db/collections";
import { studioKeys } from "@/lib/studio/query-keys";
import { refreshCatalogAfterEdit } from "./refresh-catalog";
import type { AdminTableName } from "@/types/database";
import { showToast } from "@/state/ui/toast-state";

type WithId = { id: string };

type Change<Row> = {
  write: () => Promise<void>;
  preview: (rows: Row[]) => Row[];
  success: string;
  failure: string;
};

export type AdminCollection<Row extends WithId, Insert> = {
  rows: Row[];
  loading: boolean;
  loadError: string | null;
  load: () => void;
  create: (values: Insert) => Promise<Row | null>;
  update: (id: string, values: Partial<Insert>) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
  reorder: (orderedIds: string[]) => Promise<boolean>;
};

const NO_ROWS: never[] = [];

/** One admin table: reads, plus writes that show at once and roll back when the server refuses. */
export function useAdminCollection<Row extends WithId, Insert>(
  table: AdminTableName,
  order: SortOrder
): AdminCollection<Row, Insert> {
  const queryClient = useQueryClient();
  const queryKey = studioKeys.collection(table);
  const query = useQuery({ queryKey, queryFn: () => fetchRows<Row>(table, order) });

  const change = useMutation({
    mutationFn: (input: Change<Row>) => input.write(),
    onMutate: async ({ preview }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<Row[]>(queryKey);
      queryClient.setQueryData<Row[]>(queryKey, (rows) => rows && preview(rows));
      return { previous };
    },
    onSuccess: (_result, { success }) => {
      showToast("success", success);
      void refreshCatalogAfterEdit();
    },
    onError: (error, { failure }, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
      showToast("error", `${failure}: ${error.message}`);
    },
  });

  const run = (input: Change<Row>): Promise<boolean> =>
    change.mutateAsync(input).then(
      () => true,
      () => false
    );

  return {
    rows: query.data ?? NO_ROWS,
    loading: query.isPending,
    loadError: query.error?.message ?? null,
    load: () => void query.refetch(),

    create: async (values) => {
      let created: Row | null = null;
      const ok = await run({
        write: async () => {
          const row = await insertRow<Row, Insert>(table, values);
          created = row;
          queryClient.setQueryData<Row[]>(queryKey, (rows) => [...(rows ?? []), row]);
        },
        preview: (rows) => rows,
        success: "تم الإنشاء بنجاح.",
        failure: "فشل الإنشاء",
      });
      return ok ? created : null;
    },

    update: (id, values) =>
      run({
        write: () => updateRow<Insert>(table, id, values),
        preview: (rows) => rows.map((row) => (row.id === id ? { ...row, ...values } : row)),
        success: "تم الحفظ بنجاح.",
        failure: "فشل الحفظ",
      }),

    remove: (id) =>
      run({
        write: () => deleteRow(table, id),
        preview: (rows) => rows.filter((row) => row.id !== id),
        success: "تم الحذف بنجاح.",
        failure: "فشل الحذف",
      }),

    reorder: (orderedIds) => {
      const position = new Map(orderedIds.map((id, index) => [id, index]));
      return run({
        write: () => saveOrder(table, orderedIds),
        preview: (rows) =>
          rows
            .map((row) => ({ ...row, display_order: position.get(row.id) ?? 0 }))
            .sort((a, b) => a.display_order - b.display_order),
        success: "تم تحديث الترتيب.",
        failure: "فشل إعادة الترتيب",
      });
    },
  };
}
