import { translatorFor } from "@/i18n/translator";
import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo/site";
import { FONT_VARIABLES } from "@/lib/fonts";
import { NotFoundScene } from "@/components/layout/not-found-scene";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: `${translatorFor("ar")("notFound.title")} | ${SITE_NAME.ar}` },
  robots: { index: false, follow: true },
};

const SECTIONS: Array<{ href: string; label: string }> = (() => {
  const k = translatorFor("ar");
  return [
    { href: "/animals", label: k("knowledge.animalsTitle") },
    { href: "/compare", label: k("knowledge.compareTitle") },
    { href: "/events", label: k("knowledge.eventsTitle") },
    { href: "/legends", label: k("knowledge.legendsTitle") },
  ];
})();

export default function GlobalNotFound() {
  const t = translatorFor("ar");

  return (
    <html lang="ar" dir="rtl" className={`${FONT_VARIABLES} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <div aria-hidden="true" className="nf-backdrop">
          <div className="luxe-grid absolute inset-0" />
        </div>
        <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
          <NotFoundScene />

          <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">
            {t("notFound.title")}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">
            {t("notFound.body")}
          </p>

          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="btn-luxe mt-8 inline-flex items-center justify-center rounded-full px-9 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
          >
            {t("notFound.cta")}
          </a>

          <div className="glass-luxe mt-12 w-full max-w-lg rounded-[1.75rem] px-6 py-7">
            <p className="text-micro font-bold uppercase tracking-[0.2em] text-neutral-500">
              {t("notFound.suggestionsHeading")}
            </p>
            <nav aria-label={t("notFound.suggestionsHeading")} className="mt-5 flex flex-wrap justify-center gap-2.5">
              {SECTIONS.map((section) => (
                <a
                  key={section.href}
                  href={section.href}
                  className="chip-luxe rounded-full px-5 py-2 text-sm font-semibold"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </body>
    </html>
  );
}
