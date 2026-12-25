import { NotFoundView } from "@/components/layout/not-found-view";

/**
 * No metadata here: this file gets no params, and asking next-intl for the locale would read the
 * request headers, which breaks the statically cached pages. Each page names its own missing item.
 */
export default function NotFound() {
  return <NotFoundView />;
}
