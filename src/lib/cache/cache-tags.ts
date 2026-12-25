/**
 * One tag per database. An admin edit can change the home feed, related legends and world pages
 * at the same time, so finer tags would only add ways to miss one of them.
 */
export const CACHE_TAGS = {
  catalog: "catalog",
  content: "blog",
} as const;
