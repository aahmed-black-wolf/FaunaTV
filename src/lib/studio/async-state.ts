import type { UseQueryResult } from "@tanstack/react-query";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: T };

export function toAsyncState<T>(query: UseQueryResult<T>): AsyncState<T> {
  if (query.isSuccess) return { status: "ready", data: query.data };
  if (query.isError) return { status: "error", message: query.error.message };
  return { status: "loading" };
}
