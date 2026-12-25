import { hasLocale } from "next-intl";
import { NextResponse } from "next/server";
import { routing } from "@/i18n/routing";
import { getHomeShelfItems } from "@/lib/home/home-feed";
import type { HomeShelfResponse } from "@/lib/home/shelf";

/** The same for every visitor, so the browser and the CDN may keep it as long as the page itself. */
const PUBLIC = { "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600" } as const;
const NO_STORE = { "Cache-Control": "no-store" } as const;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; shelf: string }> }
) {
  const { locale, shelf } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return NextResponse.json({ error: "not_found" }, { status: 404, headers: NO_STORE });
  }

  try {
    const items = await getHomeShelfItems(locale, shelf);
    if (!items) return NextResponse.json({ error: "not_found" }, { status: 404, headers: NO_STORE });
    return NextResponse.json({ items } satisfies HomeShelfResponse, { headers: PUBLIC });
  } catch (error) {
    console.error(`[api/home] shelf ${shelf} unavailable`, error);
    return NextResponse.json({ error: "unavailable" }, { status: 503, headers: NO_STORE });
  }
}
