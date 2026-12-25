"use client";

import { useEffect } from "react";
import { trackError } from "@/lib/analytics/track";
import { FONT_VARIABLES } from "@/lib/fonts";
import { NotFoundScene } from "@/components/layout/not-found-scene";
import "./globals.css";

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    trackError(error.message, error.digest ? `digest:${error.digest}` : error.stack);
  }, [error]);

  return (
    <html lang="ar" dir="rtl" className={`${FONT_VARIABLES} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <div aria-hidden="true" className="nf-backdrop">
          <div className="luxe-grid absolute inset-0" />
        </div>
        <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
          <NotFoundScene code="!" />

          <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">
            حدث خطأ غير متوقع
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">
            نعتذر عن هذا الخلل. حاول مرة أخرى أو عد إلى الرئيسية.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => unstable_retry()}
              className="btn-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
            >
              إعادة المحاولة
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="btn-ghost-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold transition-colors duration-300"
            >
              العودة إلى الرئيسية
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
