type HistoryEntry = { key: string; url: string | null };
type NavigationApi = {
  currentEntry: { index: number } | null;
  entries(): HistoryEntry[];
  traverseTo(key: string): unknown;
};

/**
 * Returns to the last other page of this site, at the place the visitor left it. False when there is
 * none (they came from a search engine) or the browser cannot tell, so a plain link can take over.
 */
export function goBackWithinSite(): boolean {
  const navigation = (window as Window & { navigation?: NavigationApi }).navigation;
  if (!navigation?.currentEntry) return false;

  // Jumps to a chapter are history entries too, and must not count as a page.
  const previous = navigation
    .entries()
    .slice(0, navigation.currentEntry.index)
    .findLast(({ url }) => url && new URL(url).pathname !== window.location.pathname);
  if (!previous) return false;

  navigation.traverseTo(previous.key);
  return true;
}
