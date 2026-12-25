import { useTranslations } from "next-intl";
import type { LegendRow, LegendVideoRow, WorldRow } from "@/types/database";
import { localizeLegend, localizeVideo, localizeWorld } from "@/i18n/localize";
import { categoryLabel } from "@/i18n/taxonomy";
import { normalizeChapters } from "@/types/database";
import { isValidTimestamp, timestampToSeconds } from "@/lib/catalog/youtube";
import { resolveVideoSource, videoSourceUrl, videoThumbnail } from "@/lib/catalog/video-source";
import { legendBasePath } from "@/lib/legends/legend-metadata";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import type { Locale } from "@/i18n/routing";
import { localizedUrl, describe } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/json-ld";

function isoDuration(stamp: string | null | undefined): string | undefined {
  if (!stamp || !isValidTimestamp(stamp)) return undefined;
  const total = timestampToSeconds(stamp);
  if (total <= 0) return undefined;
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s ? `${s}S` : ""}`;
}

export function LegendJsonLd({
  legend: legendRow,
  videos: videoRows,
  world: worldRow,
  locale,
}: {
  legend: LegendRow;
  videos: LegendVideoRow[];
  world: WorldRow | null;
  locale: Locale;
}) {
  const legend = localizeLegend(legendRow, locale);
  const videos = videoRows.map((v) => localizeVideo(v, locale));
  const world = worldRow ? localizeWorld(worldRow, locale) : null;

  const basePath = legendBasePath(legend.category, legend.slug);
  const url = localizedUrl(basePath, locale);
  const image = legend.backdrop_image_url || legend.card_image_url;
  const description = describe(locale, legend.quote, legend.desc_text, legend.title);
  const organizationId = ORGANIZATION_ID;

  const subject = {
    "@type": "Thing",
    "@id": `${url}#subject`,
    name: legend.name,
    description,
    image: image ?? undefined,
    subjectOf: { "@id": `${url}#article` },
  };

  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: legend.name,
    name: legend.name,
    description,
    image: image ? [image] : undefined,
    datePublished: legend.created_at,
    dateModified: legend.created_at,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    ...contentRights(locale),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": websiteId(locale) },
    inLanguage: locale,
    articleSection: categoryLabel(locale, legend.category),
    about: { "@id": `${url}#subject` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const videoObjects = videos.flatMap((video, index) => {
    const sourceUrl = videoSourceUrl(video);
    const source = resolveVideoSource(sourceUrl);
    if (!source) return [];

    const { duration } = normalizeChapters(video.chapters);
    const thumbnailUrl =
      videoThumbnail(sourceUrl, video.poster_url) ||
      legend.backdrop_image_url ||
      legend.card_image_url;

    return [
      {
        "@type": "VideoObject",
        "@id": `${url}#video-${index + 1}`,
        name: video.title,
        description: describe(locale, legend.quote, legend.desc_text, video.title),
        thumbnailUrl,
        uploadDate: video.created_at,
        duration: isoDuration(duration),
        embedUrl: source.kind === "iframe" ? source.url : undefined,
        contentUrl: source.kind === "file" ? source.url : source.watchUrl,
        publisher: { "@id": organizationId },
        inLanguage: locale,
        about: { "@id": `${url}#subject` },
        isPartOf: { "@id": `${url}#article` },
      },
    ];
  });

  const breadcrumbItems: { name: string; item: string }[] = [
    { name: (useTranslations())("common.home"), item: localizedUrl("/", locale) },
    ...(world ? [{ name: world.name, item: localizedUrl(`/world/${world.id}`, locale) }] : []),
    { name: legend.name, item: url },
  ];

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: breadcrumbItems.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...article,
        ...(videoObjects.length
          ? { video: videoObjects.map((video) => ({ "@id": video["@id"] })) }
          : {}),
      },
      subject,
      ...videoObjects,
      breadcrumb,
    ],
  };

  return <JsonLd data={graph} />;
}
