import { getTranslations } from "next-intl/server";
import { Link } from "@/components/ui/link";
import { PageShell } from "./page-shell";
import { NotFoundScene } from "./not-found-scene";
import { getChromeNav } from "@/lib/layout/get-chrome-nav";
import { holdBriefly } from "@/lib/cache/hold-briefly";
import type { Locale } from "@/i18n/routing";

export async function ContentUnavailable({ locale }: { locale: Locale }) {
  await holdBriefly();
  const t = await getTranslations({ locale, namespace: "contentUnavailable" });
  const chrome = await getChromeNav(locale);

  return (
    <PageShell chrome={chrome}>
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <NotFoundScene code="…" />
        <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">{t("title")}</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">{t("body")}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/blog"
            className="btn-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
          >
            {t("browse")}
          </Link>
          <Link
            href="/"
            className="btn-ghost-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold transition-colors duration-300"
          >
            {t("home")}
          </Link>
        </div>
      </main>
    </PageShell>
  );
}
