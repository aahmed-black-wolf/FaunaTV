"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { studioKeys } from "@/lib/studio/query-keys";
import { fetchLegendWorldLinks, setLegendWorlds } from "@/lib/db/legend-worlds";
import { refreshCatalogAfterEdit } from "./refresh-catalog";
import { showToast } from "@/state/ui/toast-state";

export type LegendWorldLinks = {
  loading: boolean;
  loadError: string | null;
  load: () => void;
  worldIdsOf: (legendId: string) => string[];
  replaceForLegend: (legendId: string, worldIds: string[]) => Promise<boolean>;
};

export function useLegendWorldLinks(): LegendWorldLinks {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: studioKeys.legendWorlds, queryFn: fetchLegendWorldLinks });

  const worldIdsOf = (legendId: string) =>
    (query.data ?? []).filter((link) => link.legend_id === legendId).map((link) => link.world_id);

  const replace = useMutation({
    mutationFn: ({ legendId, worldIds }: { legendId: string; worldIds: string[] }) =>
      setLegendWorlds(legendId, worldIdsOf(legendId), worldIds),
    onSuccess: () => void refreshCatalogAfterEdit(),
    onError: (error) => showToast("error", `فشل تحديث عوالم الأسطورة: ${error.message}`),
    onSettled: () => queryClient.invalidateQueries({ queryKey: studioKeys.legendWorlds }),
  });

  return {
    loading: query.isPending,
    loadError: query.error?.message ?? null,
    load: () => void query.refetch(),
    worldIdsOf,
    replaceForLegend: (legendId, worldIds) =>
      replace.mutateAsync({ legendId, worldIds }).then(
        () => true,
        () => false
      ),
  };
}
