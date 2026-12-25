import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { hasSuperAdminAccess } from "@/lib/auth/admin-access";
import { insertAnalyticsEvent } from "@/lib/db/analytics-events";
import { getClientIp } from "@/lib/security/rate-limit";
import { STUDIO_ACCESS_DENIED, STUDIO_HOME } from "@/lib/studio/sections";

const eventsClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function logDeniedAccess(request: NextRequest, userId: string): Promise<void> {
  try {
    await insertAnalyticsEvent(eventsClient, {
      type: "security",
      session_id: `proxy:${getClientIp(request)}`,
      path: request.nextUrl.pathname,
      metadata: { subtype: "admin_access_denied", userId },
    });
  } catch (error) {
    console.error("[proxy] could not log a denied access", error);
  }
}

/** First gate of the studio, and the place where its session cookies are refreshed. */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
        },
      },
    }
  );

  const redirectTo = (path: string) => {
    const redirect = NextResponse.redirect(new URL(path, request.url));
    // A refreshed session must survive the redirect, or the visitor is signed out.
    for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
    return redirect;
  };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return redirectTo(`/login?redirect=${encodeURIComponent(pathname)}`);

  const isAccessDeniedPage = pathname === STUDIO_ACCESS_DENIED;
  const allowed = await hasSuperAdminAccess(supabase, user.email);
  if (!allowed && !isAccessDeniedPage) {
    await logDeniedAccess(request, user.id);
    return redirectTo(STUDIO_ACCESS_DENIED);
  }
  if (allowed && isAccessDeniedPage) return redirectTo(STUDIO_HOME);
  return response;
}

export const config = {
  matcher: ["/studio/:path*"],
};
