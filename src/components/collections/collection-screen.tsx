import { ImmersiveHero } from "@/components/common/immersive-hero";
import { PlaceTile } from "@/components/common/place-tile";
import { SectionHeading } from "@/components/common/section-heading";
import { ShelfRow } from "@/components/common/shelf-row";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ChevronIcon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import type { Locale } from "@/i18n/routing";
import { translatorFor } from "@/i18n/translator";
import type { ChromeNav } from "@/lib/layout/chrome";
import type { Collection } from "@/lib/collections/collection";
import { CollectionStories } from "./collection-stories";

const TITLES = {
  world: { stories: "worldPage.storiesTitle", others: "worldPage.otherWorldsTitle" },
  category: { stories: "categoryPage.storiesTitle", others: "categoryPage.otherSectionsTitle" },
} as const;

export function CollectionScreen({
  kind,
  collection,
  chrome,
  locale,
}: {
  kind: keyof typeof TITLES;
  collection: Collection;
  chrome: ChromeNav;
  locale: Locale;
}) {
  const t = translatorFor(locale);

  return (
    <div className="relative min-h-screen">
      <Header chrome={chrome} />

      <main>
        <ImmersiveHero image={collection.heroImage} alt={collection.title}>
          <nav
            aria-label={t("breadcrumbs.nav")}
            className="mb-3 flex items-center gap-2 text-caption font-medium"
          >
            <Link href="/" className="py-1 text-neutral-300 transition-colors duration-200 hover:text-white">
              {t("common.home")}
            </Link>
            <ChevronIcon
              direction={locale === "ar" ? "left" : "right"}
              className="h-3 w-3 shrink-0 text-neutral-500"
            />
            <span aria-current="page" className="font-bold text-white">
              {collection.title}
            </span>
          </nav>
          <h1 className="font-heading text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.1] font-black text-white">
            {collection.title}
          </h1>
          {collection.description && (
            <p className="mt-3 max-w-xl text-lede leading-body text-neutral-200">
              {collection.description}
            </p>
          )}
        </ImmersiveHero>

        <section className="page-container py-8 md:py-10">
          {collection.stories.length > 0 ? (
            <>
              <SectionHeading
                title={t(TITLES[kind].stories, { count: collection.stories.length })}
                className="mb-5 md:mb-6"
              />
              <CollectionStories stories={collection.stories} locale={locale} />
            </>
          ) : (
            <>
              <SectionHeading title={t("categoryPage.emptyTitle")} />
              <p className="mt-3 text-body text-neutral-300">{t("categoryPage.emptyBody")}</p>
            </>
          )}
        </section>

        {collection.others.length > 0 && (
          <section className="page-container border-t border-white/10 py-12 md:py-16">
            <SectionHeading title={t(TITLES[kind].others)} className="mb-4" />
            <ShelfRow>
              {collection.others.map((other) => (
                <PlaceTile
                  key={other.id}
                  href={other.href}
                  title={other.title}
                  image={other.image}
                  sizes="(min-width: 640px) 300px, 232px"
                  className="w-[232px] shrink-0 sm:w-[300px]"
                />
              ))}
            </ShelfRow>
          </section>
        )}
      </main>

      <Footer chrome={chrome} />
    </div>
  );
}
