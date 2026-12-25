import type { Messages } from "next-intl";

/** Read only by server components, so sending them to the browser would be dead weight on every page. */
const SERVER_ONLY_NAMESPACES = new Set<string>([
  "contentUnavailable",
  "pageTitles",
  "aboutPage",
  "contactPage",
  "ocean",
]);

export function clientMessages(messages: Messages): Partial<Messages> {
  return Object.fromEntries(
    Object.entries(messages).filter(([namespace]) => !SERVER_ONLY_NAMESPACES.has(namespace))
  );
}
