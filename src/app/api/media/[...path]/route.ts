const MAX_WIDTH = 2500;

const QUALITIES = new Set([30, 75]);
const DEFAULT_QUALITY = 75;

const UPSTREAM_TIMEOUT_MS = 10_000;

const CACHE_FOREVER = "public, max-age=31536000, s-maxage=31536000, immutable";

function allowedProjectRefs(): Set<string> {
  const refs = new Set<string>();
  for (const value of [process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.BLOG_SUPABASE_URL]) {
    if (!value) continue;
    try {
      const { hostname } = new URL(value);
      if (hostname.endsWith(".supabase.co")) refs.add(hostname.slice(0, -".supabase.co".length));
    } catch {
    }
  }
  return refs;
}

function notCached(status: number): Response {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
): Promise<Response> {
  const { path } = await params;
  const [projectRef, ...objectPath] = path;
  if (!projectRef || objectPath.length < 2 || objectPath.some((part) => part === ".." || part === "")) {
    return notCached(404);
  }
  if (!allowedProjectRefs().has(projectRef)) return notCached(404);

  const encodedPath = objectPath.map(encodeURIComponent).join("/");
  const query = new URL(request.url).searchParams;
  const width = Number(query.get("width"));

  let upstream: string;
  if (Number.isInteger(width) && width > 0) {
    const quality = Number(query.get("quality"));
    const transform = new URLSearchParams({
      width: String(Math.min(width, MAX_WIDTH)),
      quality: String(QUALITIES.has(quality) ? quality : DEFAULT_QUALITY),
      resize: "contain",
    });
    upstream = `https://${projectRef}.supabase.co/storage/v1/render/image/public/${encodedPath}?${transform}`;
  } else {
    upstream = `https://${projectRef}.supabase.co/storage/v1/object/public/${encodedPath}`;
  }

  let response: Response;
  try {
    response = await fetch(upstream, {
      headers: { Accept: "image/webp,image/*;q=0.8" },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    return notCached(504);
  }

  if (!response.ok || !response.body) {
    return notCached(response.status === 404 || response.status === 400 ? 404 : 502);
  }

  const headers = new Headers({ "Cache-Control": CACHE_FOREVER });
  const contentType = response.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);

  return new Response(response.body, { status: 200, headers });
}
