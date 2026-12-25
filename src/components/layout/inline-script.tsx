"use client";

import { useLayoutEffect } from "react";

const executed = new Set<string>();

/**
 * A script that must run once, before any other script on the page.
 *
 * Normally the browser runs it while parsing the server's HTML. React never runs a script it
 * renders itself, which matters in two cases:
 * - Next renders a `notFound()` page on the client, so the script has not run yet: run it here.
 * - Switching language renders the root layout again: it already ran, so it must not run twice.
 */
export function InlineScript({ id, html }: { id: string; html: string }) {
  useLayoutEffect(() => {
    if (executed.has(id)) return;
    executed.add(id);
    const ranWhileParsing = document.getElementById(id)?.getAttribute("type") === "text/javascript";
    if (ranWhileParsing) return;
    const script = document.createElement("script");
    script.text = html;
    document.head.append(script);
    script.remove();
  }, [id, html]);

  return (
    <script
      id={id}
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
