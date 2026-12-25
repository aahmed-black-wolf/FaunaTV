"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Link } from "@/components/ui/link";
import { NotFoundScene } from "@/components/layout/not-found-scene";
import { trackError } from "@/lib/analytics/track";

export default function LocaleError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  const t = useTranslations();

  useEffect(() => {
    trackError(error.message, error.digest ? `digest:${error.digest}` : error.stack);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <NotFoundScene code="!" />

      <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">
        {t("errorPage.title")}
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">{t("errorPage.body")}</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => unstable_retry()}
          className="btn-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
        >
          {t("errorPage.retry")}
        </button>
        <Link
          href="/"
          className="btn-ghost-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold transition-colors duration-300"
        >
          {t("errorPage.home")}
        </Link>
      </div>
    </div>
  );
}
