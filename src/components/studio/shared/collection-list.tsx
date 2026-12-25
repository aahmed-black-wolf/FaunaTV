"use client";

import type { ReactNode } from "react";
import { GoldButton } from "./buttons";
import { EmptyPanel, LoadErrorPanel, LoadingRows } from "./panels";

export function ListHeader({
  title,
  createLabel,
  onCreate,
}: {
  title: string;
  createLabel: string;
  onCreate: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-heading text-lg font-black text-foreground">{title}</h2>
      <GoldButton onClick={onCreate}>{createLabel}</GoldButton>
    </div>
  );
}

/** Loading, error and empty states around the rows of one table. */
export function CollectionList({
  collection,
  isEmpty,
  emptyMessage,
  children,
}: {
  collection: { loading: boolean; loadError: string | null; load: () => void };
  isEmpty: boolean;
  emptyMessage: string;
  children: ReactNode;
}) {
  let content = children;
  if (collection.loadError) {
    content = <LoadErrorPanel message={collection.loadError} onRetry={collection.load} />;
  } else if (collection.loading) content = <LoadingRows />;
  else if (isEmpty) content = <EmptyPanel message={emptyMessage} />;
  return <div className="mt-4 space-y-3">{content}</div>;
}
