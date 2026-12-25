import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { getClientIp, hitRateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { wikimediaLadderCandidates, type VideoRendition } from "@/lib/catalog/video-source";

export const runtime = "nodejs";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function probe(rendition: VideoRendition, attempt = 0): Promise<VideoRendition | null> {
  try {
    const response = await fetch(rendition.url, {
      method: "HEAD",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FaunaTV/1.0)" },
      signal: AbortSignal.timeout(8000),
    });

    if (response.status === 404) return null;

    if (response.status === 429 && attempt === 0) {
      await sleep(1200);
      return probe(rendition, 1);
    }

    if (!response.ok) return { ...rendition, bytes: null };

    const length = response.headers.get("content-length");
    const bytes = length ? Number(length) : null;
    return { ...rendition, bytes: Number.isFinite(bytes) ? bytes : null };
  } catch {
    return rendition;
  }
}

const laddersFor = unstable_cache(
  async (sourceUrl: string): Promise<VideoRendition[]> => {
    const candidates = wikimediaLadderCandidates(sourceUrl);
    if (candidates.length === 0) return [];

    const found: VideoRendition[] = [];
    for (const [index, candidate] of candidates.entries()) {
      if (index > 0) await sleep(500);
      const result = await probe(candidate);
      if (result) found.push(result);
    }
    return found;
  },
  ["wikimedia-renditions"],
  { revalidate: 60 * 60 * 24 * 7 }
);

export async function GET(request: Request) {
  const retryAfter = hitRateLimit(`renditions:${getClientIp(request)}`, 30, 60_000);
  if (retryAfter !== null) return tooManyRequests(retryAfter);

  const sourceUrl = new URL(request.url).searchParams.get("url")?.trim();
  if (!sourceUrl || wikimediaLadderCandidates(sourceUrl).length === 0) {
    return NextResponse.json({ renditions: [] });
  }

  const renditions = await laddersFor(sourceUrl);
  return NextResponse.json(
    { renditions },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } }
  );
}
