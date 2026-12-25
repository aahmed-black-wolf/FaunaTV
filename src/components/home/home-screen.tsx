import { EmptyState } from "@/components/common/empty-state";
import { HomeHero } from "@/components/home/hero/home-hero";
import { HomeLibrary } from "@/components/home/library/home-library";
import { ShelfSection } from "@/components/home/sections/shelf-section";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { translatorFor } from "@/i18n/translator";
import type { Locale } from "@/i18n/routing";
import type { HomePage } from "@/lib/home/home-feed";
import type { getLibraryRows } from "@/lib/home/library";
import type { ChromeNav } from "@/lib/layout/chrome";
import { EditorialIntro } from "./editorial-intro";
import { ShelfLayout } from "./layouts/shelf-layout";
import { LazyShelf } from "./sections/lazy-shelf";
import { ShelfLinks } from "./shelf-links";

/** The hero and the first row are in the page; every row below asks for its own cards. */
export function HomeScreen({
  page,
  library,
  chrome,
  locale,
}: {
  page: HomePage;
  library: Awaited<ReturnType<typeof getLibraryRows>>;
  chrome: ChromeNav;
  locale: Locale;
}) {
  const t = translatorFor(locale);
  const { documentaries } = page;

  return (
    <>
      <Header chrome={chrome} />
      <main id="top" className="relative z-10 flex-1">
        <HomeHero legends={page.heroLegends} />
        {page.isEmpty ? (
          <EmptyState title={t("home.emptyTitle")} message={t("home.emptyMessage")} />
        ) : (
          <>
            {documentaries.items.length > 0 && (
              <ShelfSection shelf={documentaries.shelf}>
                <ShelfLayout shelf={documentaries.shelf} items={documentaries.items} />
              </ShelfSection>
            )}
            <HomeLibrary shelves={library.map((row) => row.shelf)} locale={locale} />
            {page.shelves.map(({ shelf }) => (
              <ShelfSection key={shelf.id} shelf={shelf}>
                <LazyShelf shelf={shelf} />
              </ShelfSection>
            ))}
            <ShelfLinks rows={[documentaries, ...library, ...page.shelves]} />
          </>
        )}
        <EditorialIntro locale={locale} />
      </main>
      <div className="relative z-10">
        <Footer chrome={chrome} />
      </div>
    </>
  );
}
