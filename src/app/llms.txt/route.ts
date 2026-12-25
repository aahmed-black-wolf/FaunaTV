import { KNOWLEDGE_SECTIONS, sameAs } from "@/lib/seo/entity";
import type { Locale } from "@/i18n/routing";
import { LOCALES, SITE_DESCRIPTION, SITE_NAME, SITE_URL, localizedUrl } from "@/lib/seo/site";
import { CONTACT } from "@/lib/legal/entity";
import { legalPath } from "@/lib/legal/legal-paths";
import { countPublished } from "@/lib/db/corpus-stats";

export const revalidate = 3600;

function sectionLines(locale: Locale, counts: Record<string, number>): string[] {
  return KNOWLEDGE_SECTIONS.map((section) => {
    const count = counts[section.path];
    const suffix = count && count > 0 ? ` (${count} pages)` : "";
    return `- [${section.name[locale]}](${localizedUrl(section.path, locale)})${suffix} — ${section.summary[locale]}`;
  });
}

export async function GET(): Promise<Response> {
  const [arCounts, enCounts] = await Promise.all([countPublished("ar"), countPublished("en")]);

  const profiles = sameAs();

  const body = [
    `# ${SITE_NAME.en} (${SITE_NAME.ar})`,
    "",
    `> ${SITE_DESCRIPTION.en}`,
    "",
    "## What FaunaTV is",
    "",
    `${SITE_NAME.en} is a bilingual wildlife platform published in full in both`,
    "English and Arabic. It is not an English site with Arabic translations, nor",
    "an Arabic site with English ones: both language trees carry the same",
    "sections, and each page declares the other as its `hreflang` alternate.",
    "",
    `- English: ${localizedUrl("/", "en")}`,
    `- Arabic:  ${localizedUrl("/", "ar")}`,
    `- Languages: ${LOCALES.join(", ")}`,
    `- Contact: ${CONTACT.email}`,
    `- Operating from: ${CONTACT.address.en}`,
    ...(profiles.length ? ["", "### Official profiles", "", ...profiles.map((u) => `- ${u}`)] : []),
    "",
    "## How the content is organised",
    "",
    "FaunaTV distinguishes two kinds of subject, and the distinction matters",
    "when citing it:",
    "",
    "- **Species** — an animal group, at `/animals/<slug>`. Carries the",
    "  scientific name, taxonomic ranks, measurements, habitat, diet, behaviour",
    "  and conservation status.",
    "- **Individual named animals** — one particular animal whose life was",
    "  documented, at `/legends/<slug>` and `/legend/<slug>`. These are",
    "  biographies of specific animals, not summaries of their species.",
    "",
    "## Sections (English)",
    "",
    ...sectionLines("en", enCounts),
    "",
    "## Sections (Arabic) — الأقسام",
    "",
    ...sectionLines("ar", arCounts),
    "",
    "## Machine-readable sources",
    "",
    `- Full sitemap (both languages): ${SITE_URL}/sitemap.xml`,
    ...KNOWLEDGE_SECTIONS.map(
      (section) => `- Section sitemap: ${SITE_URL}${section.path}/sitemap.xml`
    ),
    `- robots.txt: ${SITE_URL}/robots.txt`,
    "- Every page carries schema.org JSON-LD: Organization and WebSite site-wide,",
    "  plus BlogPosting, CollectionPage, BreadcrumbList, VideoObject and taxon",
    "  markup on the pages that warrant them.",
    "",
    "## Sourcing",
    "",
    "Articles and species files cite their sources in a `citation` field in the",
    "page's JSON-LD and list them visibly at the foot of the page. Where AI",
    "assists with translation or editing, FaunaTV says so in its published AI",
    `policy: ${localizedUrl(legalPath("ai-policy"), "en")}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
