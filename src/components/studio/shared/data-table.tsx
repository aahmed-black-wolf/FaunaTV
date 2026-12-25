import type { ReactNode } from "react";

export type DataTableColumn<T> = {
  key: string;
  label: string;
  render?: (row: T) => ReactNode;
};

export function DataTable<T>({
  columns,
  rows,
  emptyMessage,
  rowKey,
}: {
  columns: DataTableColumn<T>[];
  rows: T[];
  emptyMessage: string;
  rowKey: (row: T) => string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-edge-strong bg-white/[0.02] p-8 text-center text-sm text-neutral-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="scrollbar-none overflow-x-auto">
      <table className="w-full min-w-[480px] text-sm">
        <thead>
          <tr className="border-b border-edge text-xs font-bold text-neutral-500">
            {columns.map((c) => (
              <th key={c.key} className="px-3 py-2 text-start">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-edge-hairline transition-colors duration-200 hover:bg-white/[0.02]">
              {columns.map((c) => (
                <td key={c.key} className="px-3 py-2.5 text-neutral-300">
                  {c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? "—")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
