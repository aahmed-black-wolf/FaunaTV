import { extractYouTubeId, youTubeThumbnail } from "./youtube";

export type VideoProviderId =
  | "youtube"
  | "vimeo"
  | "dailymotion"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "twitch"
  | "rumble"
  | "odysee"
  | "archive"
  | "streamable"
  | "wistia"
  | "loom"
  | "drive"
  | "bunny"
  | "cloudflare"
  | "file"
  | "generic";

export type VideoSource = {
  provider: VideoProviderId;
  label: string;
  kind: "iframe" | "file";
  url: string;
  supportsSeek: boolean;
  thumbnail: string | null;
  watchUrl: string;
};

export type ResolveOptions = {
  startSeconds?: number | null;
  autoplay?: boolean;
  host?: string;
};

const FILE_EXTENSIONS = [
  ".mp4",
  ".m4v",
  ".webm",
  ".ogv",
  ".ogg",
  ".mov",
  ".mkv",
  ".avi",
  ".m3u8",
  ".mpd",
];

export const PROVIDER_LABELS: Record<VideoProviderId, string> = {
  youtube: "YouTube",
  vimeo: "Vimeo",
  dailymotion: "Dailymotion",
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  twitch: "Twitch",
  rumble: "Rumble",
  odysee: "Odysee",
  archive: "Internet Archive",
  streamable: "Streamable",
  wistia: "Wistia",
  loom: "Loom",
  drive: "Google Drive",
  bunny: "Bunny Stream",
  cloudflare: "Cloudflare Stream",
  file: "Direct file",
  generic: "Embedded link",
};

function parse(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    return new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }
}

function hostOf(url: URL): string {
  return url.hostname.replace(/^www\./i, "").toLowerCase();
}

function isHost(url: URL, ...domains: string[]): boolean {
  const host = hostOf(url);
  return domains.some((domain) => host === domain || host.endsWith(`.${domain}`));
}

function withParams(base: string, params: Record<string, string | undefined>): string {
  const url = new URL(base);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, value);
  }
  return url.toString();
}

function toHms(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${h}h${m}m${s}s`;
}

export function resolveVideoSource(
  rawUrl: string | null | undefined,
  options: ResolveOptions = {}
): VideoSource | null {
  if (!rawUrl) return null;

  const bareYouTubeId = /^[\w-]{11}$/.test(rawUrl.trim()) ? rawUrl.trim() : null;
  const url = bareYouTubeId ? parse(`https://www.youtube.com/watch?v=${bareYouTubeId}`) : parse(rawUrl);
  if (!url) return null;

  const { startSeconds, autoplay, host } = options;
  const start = typeof startSeconds === "number" && startSeconds > 0 ? Math.floor(startSeconds) : null;
  const autoplayParam = autoplay ? "1" : undefined;
  const canonical = url.toString();

  const make = (
    provider: VideoProviderId,
    fields: Partial<VideoSource> & Pick<VideoSource, "url">
  ): VideoSource => ({
    provider,
    label: PROVIDER_LABELS[provider],
    kind: "iframe",
    supportsSeek: false,
    thumbnail: null,
    watchUrl: canonical,
    ...fields,
  });

  const youTubeId = extractYouTubeId(canonical);
  if (youTubeId) {
    return make("youtube", {
      url: withParams(`https://www.youtube-nocookie.com/embed/${youTubeId}`, {
        start: start ? String(start) : undefined,
        autoplay: autoplayParam,
      }),
      supportsSeek: true,
      thumbnail: youTubeThumbnail(youTubeId),
      watchUrl: `https://www.youtube.com/watch?v=${youTubeId}`,
    });
  }

  if (isHost(url, "vimeo.com")) {
    const segments = url.pathname.split("/").filter(Boolean);
    const idIndex = segments.findIndex((s) => /^\d+$/.test(s));
    if (idIndex !== -1) {
      const id = segments[idIndex];
      const privacyHash = segments[idIndex + 1];
      const base = withParams(`https://player.vimeo.com/video/${id}`, {
        h: privacyHash && /^[0-9a-f]+$/i.test(privacyHash) ? privacyHash : undefined,
        autoplay: autoplayParam,
      });
      return make("vimeo", {
        url: start ? `${base}#t=${start}s` : base,
        supportsSeek: true,
        watchUrl: `https://vimeo.com/${id}`,
      });
    }
  }

  if (isHost(url, "dailymotion.com", "dai.ly")) {
    const id = isHost(url, "dai.ly")
      ? url.pathname.split("/").filter(Boolean)[0]
      : url.pathname.split("/").filter(Boolean).pop();
    if (id) {
      return make("dailymotion", {
        url: withParams(`https://www.dailymotion.com/embed/video/${id}`, {
          start: start ? String(start) : undefined,
          autoplay: autoplayParam,
        }),
        supportsSeek: true,
        thumbnail: `https://www.dailymotion.com/thumbnail/video/${id}`,
        watchUrl: `https://www.dailymotion.com/video/${id}`,
      });
    }
  }

  if (isHost(url, "facebook.com", "fb.watch")) {
    return make("facebook", {
      url: withParams("https://www.facebook.com/plugins/video.php", {
        href: canonical,
        show_text: "false",
        t: start ? String(start) : undefined,
        autoplay: autoplayParam,
      }),
      supportsSeek: true,
    });
  }

  if (isHost(url, "instagram.com")) {
    const code = url.pathname.match(/\/(?:p|reel|reels|tv)\/([\w-]+)/)?.[1];
    if (code) {
      return make("instagram", {
        url: `https://www.instagram.com/p/${code}/embed`,
        watchUrl: `https://www.instagram.com/p/${code}/`,
      });
    }
  }

  if (isHost(url, "tiktok.com")) {
    const id = url.pathname.match(/\/video\/(\d+)/)?.[1];
    if (id) return make("tiktok", { url: `https://www.tiktok.com/embed/v2/${id}` });
  }

  if (isHost(url, "twitch.tv")) {
    const videoId = url.pathname.match(/\/videos\/(\d+)/)?.[1];
    const channel = url.pathname.split("/").filter(Boolean)[0];
    const parent = host ?? undefined;
    if (videoId) {
      return make("twitch", {
        url: withParams("https://player.twitch.tv/", {
          video: videoId,
          parent,
          time: start ? toHms(start) : undefined,
          autoplay: autoplay ? "true" : "false",
        }),
        supportsSeek: true,
      });
    }
    if (channel) {
      return make("twitch", {
        url: withParams("https://player.twitch.tv/", {
          channel,
          parent,
          autoplay: autoplay ? "true" : "false",
        }),
      });
    }
  }

  if (isHost(url, "rumble.com")) {
    const embedId = url.pathname.match(/\/embed\/([\w.-]+)/)?.[1];
    if (embedId) return make("rumble", { url: `https://rumble.com/embed/${embedId}/` });
  }

  if (isHost(url, "odysee.com")) {
    if (url.pathname.startsWith("/$/embed/")) return make("odysee", { url: canonical });
    const path = url.pathname.replace(/^\//, "");
    if (path) return make("odysee", { url: `https://odysee.com/$/embed/${path}` });
  }

  if (isHost(url, "archive.org")) {
    const id = url.pathname.match(/\/(?:details|embed|download)\/([^/]+)/)?.[1];
    if (id) {
      return make("archive", {
        url: withParams(`https://archive.org/embed/${id}`, {
          start: start ? String(start) : undefined,
        }),
        supportsSeek: true,
        thumbnail: `https://archive.org/services/img/${id}`,
        watchUrl: `https://archive.org/details/${id}`,
      });
    }
  }

  if (isHost(url, "streamable.com")) {
    const id = url.pathname.split("/").filter(Boolean).pop();
    if (id) return make("streamable", { url: `https://streamable.com/e/${id}` });
  }

  if (isHost(url, "wistia.com", "wistia.net", "wi.st")) {
    const id = url.pathname.match(/\/(?:medias|embed\/iframe)\/([\w-]+)/)?.[1];
    if (id) return make("wistia", { url: `https://fast.wistia.net/embed/iframe/${id}` });
  }

  if (isHost(url, "loom.com")) {
    const id = url.pathname.match(/\/(?:share|embed)\/([\w-]+)/)?.[1];
    if (id) return make("loom", { url: `https://www.loom.com/embed/${id}` });
  }

  if (isHost(url, "drive.google.com")) {
    const id = url.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] ?? url.searchParams.get("id");
    if (id) return make("drive", { url: `https://drive.google.com/file/d/${id}/preview` });
  }

  if (isHost(url, "mediadelivery.net")) return make("bunny", { url: canonical });
  if (isHost(url, "cloudflarestream.com") || isHost(url, "videodelivery.net")) {
    return make("cloudflare", { url: canonical });
  }

  const pathname = url.pathname.toLowerCase();
  if (FILE_EXTENSIONS.some((ext) => pathname.endsWith(ext))) {
    return make("file", { kind: "file", url: canonical, supportsSeek: true });
  }

  return make("generic", { url: canonical });
}

export const WIKIMEDIA_LADDER_HEIGHTS = [1080, 720, 480, 360, 240] as const;

export type VideoRendition = {
  height: number;
  label: string;
  url: string;
  bytes: number | null;
};

export function wikimediaTranscodePrefix(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }
  if (url.hostname.toLowerCase() !== "upload.wikimedia.org") return null;

  const segments = url.pathname.split("/").filter(Boolean);
  const last = segments[segments.length - 1];
  if (!last) return null;

  const transcodeMatch = last.match(/^(.+?)\.(\d{3,4})p\.(?:vp9|vp8|h264)\.(?:webm|mp4)$/i);
  if (transcodeMatch) {
    segments[segments.length - 1] = transcodeMatch[1];
    return `${url.origin}/${segments.join("/")}`;
  }

  if (!/\.(webm|ogv|ogg|mp4|mov)$/i.test(last)) return null;
  const commonsIndex = segments.indexOf("commons");
  if (commonsIndex === -1 || segments.includes("transcoded")) return null;

  const rebuilt = [
    ...segments.slice(0, commonsIndex + 1),
    "transcoded",
    ...segments.slice(commonsIndex + 1),
    last,
  ];
  return `${url.origin}/${rebuilt.join("/")}`;
}

export function wikimediaLadderCandidates(rawUrl: string | null | undefined): VideoRendition[] {
  const prefix = wikimediaTranscodePrefix(rawUrl);
  if (!prefix) return [];
  return WIKIMEDIA_LADDER_HEIGHTS.map((height) => ({
    height,
    label: `${height}p`,
    url: `${prefix}.${height}p.vp9.webm`,
    bytes: null,
  }));
}

export function videoSourceUrl(row: {
  source_url?: string | null;
  youtube_url?: string | null;
  youtube_id?: string | null;
}): string | null {
  return (
    row.source_url?.trim() || row.youtube_url?.trim() || row.youtube_id?.trim() || null
  );
}

export function videoThumbnail(
  rawUrl: string | null | undefined,
  posterOverride?: string | null
): string | null {
  const override = posterOverride?.trim();
  if (override && !isVideoFileUrl(override)) return override;
  return resolveVideoSource(rawUrl)?.thumbnail ?? null;
}

export function isVideoFileUrl(raw: string): boolean {
  const url = parse(raw);
  if (!url) return false;
  const path = url.pathname.toLowerCase();
  return FILE_EXTENSIONS.some((ext) => path.endsWith(ext));
}
