import "server-only";
import { lookup, resolve4, resolve6 } from "node:dns/promises";
import { isBlockedAddress } from "./ip-address";

const MAX_REDIRECTS = 3;
const TIMEOUT_MS = 8000;

export class UnsafeUrlError extends Error {}

async function resolveHost(host: string): Promise<string[]> {
  try {
    return (await lookup(host, { all: true })).map((entry) => entry.address);
  } catch {
    // Cloudflare Workers has no `lookup`.
    const records = await Promise.allSettled([resolve4(host), resolve6(host)]);
    return records.flatMap((record) => (record.status === "fulfilled" ? record.value : []));
  }
}

async function assertPublicUrl(url: URL): Promise<void> {
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new UnsafeUrlError();
  if (url.username || url.password) throw new UnsafeUrlError();

  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (host === "localhost" || host.endsWith(".localhost")) throw new UnsafeUrlError();

  const isLiteral = host.includes(":") || /^[\d.]+$/.test(host);
  const addresses = isLiteral ? [host] : await resolveHost(host);
  if (addresses.length === 0 || addresses.some(isBlockedAddress)) throw new UnsafeUrlError();
}

/**
 * Fetches a URL that a person typed in. Every redirect hop is checked, so a public address cannot
 * forward the server to a private one. The name is resolved again by `fetch`, so a DNS record that
 * changes in between can still slip through: keep callers behind an admin check.
 */
export async function safeFetch(rawUrl: string, init: { method?: string } = {}): Promise<Response> {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  let url = parseUrl(rawUrl);

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    await assertPublicUrl(url);
    const response = await fetch(url, {
      method: init.method,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FaunaTV/1.0)" },
      redirect: "manual",
      signal,
    });
    const location = response.status >= 300 && response.status < 400 && response.headers.get("location");
    if (!location) return response;
    await response.body?.cancel();
    url = parseUrl(location, url);
  }
  throw new UnsafeUrlError();
}

function parseUrl(value: string, base?: URL): URL {
  try {
    return new URL(value, base);
  } catch {
    throw new UnsafeUrlError();
  }
}
