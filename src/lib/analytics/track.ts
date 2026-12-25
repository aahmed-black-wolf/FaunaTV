"use client";

import { hasAuthCookie } from "@/lib/auth/session-cookie";

const SESSION_KEY = "wl:analytics:session";

function getSessionId(): string {
  if (typeof window === "undefined") return "server";
  try {
    let id = window.sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      window.sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "unknown";
  }
}

type DeviceInfo = {
  device_type: "desktop" | "mobile" | "tablet";
  browser: string;
  os: string;
  screen_width: number;
  screen_height: number;
  language: string;
};

let cachedDeviceInfo: DeviceInfo | null = null;

function getDeviceInfo(): DeviceInfo {
  if (cachedDeviceInfo) return cachedDeviceInfo;

  const ua = navigator.userAgent;
  const isTablet = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
  const isMobile = !isTablet && /Mobi|Android|iPhone/i.test(ua);
  const device_type = isTablet ? "tablet" : isMobile ? "mobile" : "desktop";

  let browser = "Other";
  if (/Edg\//.test(ua)) browser = "Edge";
  else if (/OPR\//.test(ua)) browser = "Opera";
  else if (/Chrome\//.test(ua) && !/Edg\//.test(ua)) browser = "Chrome";
  else if (/Firefox\//.test(ua)) browser = "Firefox";
  else if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) browser = "Safari";

  let os = "Other";
  if (/Windows/.test(ua)) os = "Windows";
  else if (/Mac OS X/.test(ua)) os = "macOS";
  else if (/Android/.test(ua)) os = "Android";
  else if (/iPhone|iPad|iOS/.test(ua)) os = "iOS";
  else if (/Linux/.test(ua)) os = "Linux";

  cachedDeviceInfo = {
    device_type,
    browser,
    os,
    screen_width: window.screen?.width ?? 0,
    screen_height: window.screen?.height ?? 0,
    language: navigator.language ?? "unknown",
  };

  return cachedDeviceInfo;
}

function resolveSource(referrer: string): string {
  if (!referrer) return "direct";
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (host === window.location.hostname) return "direct";
    if (host.includes("google.")) return "google";
    if (host.includes("facebook.")) return "facebook";
    if (host.includes("twitter.") || host === "x.com") return "twitter";
    if (host.includes("instagram.")) return "instagram";
    if (host.includes("whatsapp.")) return "whatsapp";
    if (host.includes("youtube.")) return "youtube";
    if (host.includes("discord.")) return "discord";
    if (host.includes("reddit.")) return "reddit";
    return "other";
  } catch {
    return "direct";
  }
}

type EventType = "pageview" | "search" | "vital" | "error" | "security";

function send(type: EventType, path: string | undefined, metadata: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({
    type,
    path,
    metadata,
    session_id: getSessionId(),
    authenticated: hasAuthCookie(),
    referrer: document.referrer || null,
    ...getDeviceInfo(),
  });

  const url = "/api/track";
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, new Blob([body], { type: "application/json" }));
  } else {
    void fetch(url, {
      method: "POST",
      body,
      keepalive: true,
      headers: { "Content-Type": "application/json" },
    }).catch(() => {});
  }
}

export function trackPageview(path: string) {
  send("pageview", path, { source: resolveSource(document.referrer) });
}

export function trackSearch(query: string, resultsCount: number) {
  send("search", window.location.pathname, { query, resultsCount, locale: navigator.language });
}

export function trackVital(name: string, value: number) {
  send("vital", window.location.pathname, { name, value });
}

export function trackError(message: string, stack?: string, severity: "error" | "warning" = "error") {
  send("error", window.location.pathname, { message, stack, severity });
}

export function trackSecurityEvent(subtype: string, metadata: Record<string, unknown> = {}) {
  send("security", window.location.pathname, { subtype, ...metadata });
}
