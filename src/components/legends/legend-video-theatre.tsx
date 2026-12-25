"use client";

import { useLocale, useTranslations } from "next-intl";
import { videoTypeLabel } from "@/i18n/taxonomy";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { normalizeChapters, type LegendVideoRow } from "@/types/database";
import { timestampToSeconds } from "@/lib/catalog/youtube";
import {
  resolveVideoSource,
  videoSourceUrl,
  videoThumbnail,
  wikimediaTranscodePrefix,
  type VideoRendition,
} from "@/lib/catalog/video-source";
import { ShelfRow } from "@/components/common/shelf-row";
import { VideoCard } from "@/components/common/video-card";
import { Badge } from "@/components/ui/badge";
import { CardArtwork } from "@/components/common/card-artwork";
import { ExpandIcon, CollapseIcon, PlayIcon, GlobeIcon } from "@/components/ui/icon";
import { useTrackVideoWatch } from "@/hooks/legends/use-track-activity";

const NO_SUBSCRIBE = () => () => {};

const EMPTY_RENDITIONS: VideoRendition[] = [];

function pickAutoRendition(renditions: VideoRendition[]): VideoRendition | null {
  if (renditions.length === 0) return null;

  const downlink =
    typeof navigator !== "undefined"
      ? (navigator as Navigator & { connection?: { downlink?: number } }).connection?.downlink
      : undefined;

  const target =
    typeof downlink === "number" && downlink > 0 ? (downlink * 1_000_000) / 2 : null;

  const ordered = [...renditions].sort((a, b) => b.height - a.height);

  if (target !== null) {
    const fits = ordered.find((rendition) => {
      if (!rendition.bytes) return rendition.height <= 480;
      const bitrate = (rendition.bytes * 8) / 408;
      return bitrate <= target;
    });
    if (fits) return fits;
    return ordered[ordered.length - 1];
  }

  return ordered.find((rendition) => rendition.height <= 480) ?? ordered[ordered.length - 1];
}

function QualityMenu({
  renditions,
  quality,
  onChange,
  label,
  autoText,
}: {
  renditions: VideoRendition[];
  quality: "auto" | number;
  onChange: (next: "auto" | number) => void;
  label: string;
  autoText: string;
}) {
  const [open, setOpen] = useState(false);
  const ordered = [...renditions].sort((a, b) => b.height - a.height);
  const current = quality === "auto" ? autoText : `${quality}p`;

  return (
    <div className="absolute top-3 start-3 z-20">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={label}
        className="rounded-full border border-edge-strong bg-black/60 px-3 py-1.5 text-micro font-bold text-white transition-colors duration-300 hover:border-white/30 hover:bg-black/80"
      >
        {current}
      </button>

      {open && (
        <ul className="absolute top-full start-0 mt-2 min-w-[9rem] overflow-hidden rounded-xl border border-edge-strong bg-black/90 py-1">
          <li>
            <button
              type="button"
              onClick={() => {
                onChange("auto");
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-start text-micro transition-colors duration-200 hover:bg-white/10 ${
                quality === "auto" ? "font-bold text-accent-gold" : "text-neutral-300"
              }`}
            >
              <span>{autoText}</span>
              {quality === "auto" && <span aria-hidden="true">✓</span>}
            </button>
          </li>
          {ordered.map((rendition) => (
            <li key={rendition.height}>
              <button
                type="button"
                onClick={() => {
                  onChange(rendition.height);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-start text-micro transition-colors duration-200 hover:bg-white/10 ${
                  quality === rendition.height
                    ? "font-bold text-accent-gold"
                    : "text-neutral-300"
                }`}
              >
                <span dir="ltr">{rendition.label}</span>
                {rendition.bytes && (
                  <span dir="ltr" className="text-neutral-500">
                    {(rendition.bytes / (1024 * 1024)).toFixed(0)} MB
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FullscreenButton({ targetRef }: { targetRef: React.RefObject<HTMLDivElement | null> }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const t = useTranslations();

  useEffect(() => {
    const handler = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const toggle = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void targetRef.current?.requestFullscreen();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isFullscreen ? t("legendPage.theatre.exitFullscreen") : t("legendPage.theatre.enterFullscreen")}
      className="absolute top-3 end-3 z-20 rounded-full border border-edge-strong bg-black/60 p-2.5 text-white transition-all duration-300 hover:border-white/30 hover:bg-black/80"
    >
      {isFullscreen ? <CollapseIcon /> : <ExpandIcon />}
    </button>
  );
}

export function LegendVideoTheatre({
  videos,
  fallbackImage,
  facts,
}: {
  videos: LegendVideoRow[];
  fallbackImage?: string | null;
  /** What there is to know about the animal, shown beside the film. */
  facts?: React.ReactNode;
}) {
  const [activeId, setActiveId] = useState(videos[0]?.id ?? null);
  const [started, setStarted] = useState(false);
  const [startSeconds, setStartSeconds] = useState<number | null>(null);
  const [fileFailed, setFileFailed] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLVideoElement>(null);
  const locale = useLocale();
  const t = useTranslations();
  useTrackVideoWatch(started ? activeId : null);

  const host = useSyncExternalStore(
    NO_SUBSCRIBE,
    () => window.location.hostname,
    () => undefined
  );

  const active = videos.find((video) => video.id === activeId) ?? videos[0];
  const activeUrl = videoSourceUrl(active ?? {});

  const [ladder, setLadder] = useState<{ url: string; renditions: VideoRendition[] }>({
    url: "",
    renditions: [],
  });
  const [choice, setChoice] = useState<{ url: string; value: "auto" | number }>({
    url: "",
    value: "auto",
  });

  const renditions = ladder.url === activeUrl ? ladder.renditions : EMPTY_RENDITIONS;
  const quality = choice.url === activeUrl ? choice.value : "auto";

  const resumeAtRef = useRef<number | null>(null);
  const wasPlayingRef = useRef(false);

  useEffect(() => {
    if (!activeUrl || !wikimediaTranscodePrefix(activeUrl)) return;

    const controller = new AbortController();
    fetch(`/api/video-renditions?url=${encodeURIComponent(activeUrl)}`, {
      signal: controller.signal,
    })
      .then((response) => response.json())
      .then((data: { renditions?: VideoRendition[] }) => {
        setLadder({ url: activeUrl, renditions: data.renditions ?? [] });
      })
      .catch(() => {
      });
    return () => controller.abort();
  }, [activeUrl]);

  useEffect(() => {
    const element = fileRef.current;
    if (!element || startSeconds === null) return;
    element.currentTime = startSeconds;
    void element.play().catch(() => {
    });
  }, [startSeconds]);

  if (videos.length === 0 || !activeId || !active) return null;

  const autoRendition = pickAutoRendition(renditions);
  const selectedRendition =
    quality === "auto"
      ? autoRendition
      : (renditions.find((rendition) => rendition.height === quality) ?? autoRendition);
  const playbackUrl = selectedRendition?.url ?? activeUrl;

  const chaptersData = normalizeChapters(active.chapters);
  const source = resolveVideoSource(playbackUrl, {
    startSeconds,
    autoplay: started,
    host,
  });

  const changeQuality = (next: "auto" | number) => {
    const element = fileRef.current;
    if (element) {
      resumeAtRef.current = element.currentTime;
      wasPlayingRef.current = !element.paused && !element.ended;
    }
    setFileFailed(false);
    setChoice({ url: activeUrl ?? "", value: next });
  };

  const handleLoadedMetadata = () => {
    setFileFailed(false);
    const element = fileRef.current;
    const resumeAt = resumeAtRef.current;
    resumeAtRef.current = null;
    if (!element) return;
    if (resumeAt !== null) element.currentTime = resumeAt;
    if (resumeAt === null ? started : wasPlayingRef.current) {
      void element.play().catch(() => {
      });
    }
  };
  const poster = videoThumbnail(activeUrl, active.poster_url) ?? fallbackImage ?? null;

  const selectVideo = (id: string) => {
    if (id === activeId) return;
    setActiveId(id);
    setStarted(true);
    setStartSeconds(null);
    setFileFailed(false);
  };

  return (
    <section id="theatre" className="py-6 md:py-10">
      <div className={facts ? "page-container" : "wide-container"}>
        <h2 className="sr-only">{t("legendPage.theatre.title")}</h2>

        <div className="relative">
          <div
            key={active.id}
            className={`animate-panel-in ${
              facts ? "grid gap-5 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-6" : ""
            }`}
          >
            <div
              ref={frameRef}
              className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black max-sm:-mx-(--page-gutter) max-sm:w-auto max-sm:rounded-none"
            >
              {source?.kind === "file" ? (
                <>
                  <video
                    ref={fileRef}
                    key={source.url}
                    src={source.url}
                    poster={poster ?? undefined}
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => setFileFailed(true)}
                    onLoadedMetadata={handleLoadedMetadata}
                    onPlay={() => setStarted(true)}
                    className="h-full w-full bg-black"
                  />
                  {renditions.length > 1 && (
                    <QualityMenu
                      renditions={renditions}
                      quality={quality}
                      onChange={changeQuality}
                      label={t("legendPage.theatre.quality")}
                      autoText={
                        autoRendition
                          ? t("legendPage.theatre.qualityAutoAt", { label: autoRendition.label })
                          : t("legendPage.theatre.qualityAuto")
                      }
                    />
                  )}
                  {fileFailed && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 px-6 text-center">
                      <p className="text-sm text-neutral-300">
                        {t("legendPage.theatre.fileFailed")}
                      </p>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-edge-strong px-4 py-2 text-xs font-bold text-white transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold"
                      >
                        {t("legendPage.theatre.openDirect")}
                      </a>
                    </div>
                  )}
                </>
              ) : source && !started ? (
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  aria-label={t("legendPage.theatre.play", { title: active.title })}
                  className="group absolute inset-0 outline-none focus-visible:ring-4 focus-visible:ring-accent-gold focus-visible:ring-inset"
                >
                  <CardArtwork
                    src={poster}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 1200px, 100vw"
                    className="object-cover"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-black/25" />
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent-gold text-black transition-transform duration-300 group-hover:scale-110 md:h-24 md:w-24"
                  >
                    <PlayIcon className="h-7 w-7 translate-x-0.5 md:h-9 md:w-9" />
                  </span>
                </button>
              ) : source ? (
                <iframe
                  key={source.url}
                  src={source.url}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={(event) => event.currentTarget.focus({ preventScroll: true })}
                  className="h-full w-full"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-neutral-500">
                  {t("legendPage.theatre.unavailable")}
                </div>
              )}
              {source?.kind === "file" && <FullscreenButton targetRef={frameRef} />}
            </div>

            <div className={facts ? "rounded-2xl bg-white/[0.05] p-5 md:p-6" : ""}>
              <div className={facts ? "" : "mt-4 flex flex-wrap items-center justify-between gap-3"}>
                <h3 className="font-sans text-lg leading-snug font-bold text-white md:text-xl">
                  {active.title}
                </h3>
                <div className={`flex shrink-0 flex-wrap items-center gap-2 ${facts ? "mt-3" : ""}`}>
                  {active.audio_lang === "en" && (
                    <span
                      title={t("legendPage.theatre.audioEnglishOnlyAria")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-edge-strong bg-white/[0.06] px-2.5 py-1 text-micro font-semibold text-neutral-200"
                    >
                      <GlobeIcon className="h-3 w-3 text-neutral-400" />
                      {t("legendPage.theatre.audioEnglishOnly")}
                    </span>
                  )}
                  {chaptersData.duration && (
                    <span
                      dir="ltr"
                      className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-neutral-300"
                    >
                      {chaptersData.duration}
                    </span>
                  )}
                  <Badge>{videoTypeLabel(locale, active.video_type)}</Badge>
                </div>
              </div>
              {facts && <div className="mt-5 border-t border-white/10 pt-4">{facts}</div>}
            </div>

            {chaptersData.items.length > 0 && source?.supportsSeek && (
              <ul className={`grid gap-2 sm:grid-cols-2 ${facts ? "lg:col-span-2 lg:grid-cols-3" : "mt-5"}`}>
                {chaptersData.items.map((chapter, i) => {
                  const seconds = timestampToSeconds(chapter.time);
                  const isCurrent = startSeconds === seconds;
                  return (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => {
                          setStarted(true);
                          setStartSeconds(seconds);
                        }}
                        className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-start transition-colors duration-300 ${
                          isCurrent
                            ? "border-accent-gold/40 bg-white/[0.06]"
                            : "border-edge-hairline bg-white/[0.03] hover:border-edge-strong"
                        }`}
                      >
                        <span dir="ltr" className="shrink-0 font-mono text-xs font-bold text-accent-gold">
                          {chapter.time}
                        </span>
                        <span className="truncate text-sm text-neutral-300 transition-colors duration-300 group-hover:text-white">
                          {chapter.label}
                        </span>
                        <PlayIcon className="ms-auto h-3 w-3 shrink-0 text-accent-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {videos.length > 1 && (
            <div className="mt-8">
              <ShelfRow>
                {videos.map((video) => (
                  <VideoCard
                    key={video.id}
                    title={video.title}
                    subtitle={videoTypeLabel(locale, video.video_type)}
                    image={videoThumbnail(videoSourceUrl(video), video.poster_url) ?? fallbackImage}
                    duration={normalizeChapters(video.chapters).duration}
                    isActive={video.id === active.id}
                    onSelect={() => selectVideo(video.id)}
                  />
                ))}
              </ShelfRow>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
