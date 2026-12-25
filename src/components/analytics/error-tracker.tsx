"use client";

import { useEffect } from "react";
import { trackError } from "@/lib/analytics/track";
import { reportWebVitals } from "@/lib/analytics/web-vitals";

export function ErrorTracker() {
  useEffect(() => {
    reportWebVitals();

    const onError = (event: ErrorEvent) => {
      trackError(event.message, event.error?.stack);
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      const reason: unknown = event.reason;
      trackError(
        reason instanceof Error ? reason.message : String(reason),
        reason instanceof Error ? reason.stack : undefined
      );
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
