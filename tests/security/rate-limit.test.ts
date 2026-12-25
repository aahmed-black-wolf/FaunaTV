import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearRateLimit, getClientIp, hitRateLimit } from "@/lib/security/rate-limit";
import { BodyTooLargeError, readLimited } from "@/lib/security/read-limited";

describe("hitRateLimit", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("blocks after the maximum and reports the seconds left", () => {
    expect(hitRateLimit("a", 2, 10_000)).toBeNull();
    expect(hitRateLimit("a", 2, 10_000)).toBeNull();
    vi.advanceTimersByTime(4_000);
    expect(hitRateLimit("a", 2, 10_000)).toBe(6);
  });

  it("starts again when the window ends", () => {
    hitRateLimit("b", 1, 1_000);
    expect(hitRateLimit("b", 1, 1_000)).not.toBeNull();
    vi.advanceTimersByTime(1_000);
    expect(hitRateLimit("b", 1, 1_000)).toBeNull();
  });

  it("counts every key on its own, and forgets a cleared one", () => {
    hitRateLimit("c", 1, 1_000);
    expect(hitRateLimit("d", 1, 1_000)).toBeNull();
    clearRateLimit("c");
    expect(hitRateLimit("c", 1, 1_000)).toBeNull();
  });
});

describe("getClientIp", () => {
  it("trusts the Cloudflare header over one that a visitor can send", () => {
    const headers = { "x-forwarded-for": "1.1.1.1", "cf-connecting-ip": "2.2.2.2" };
    expect(getClientIp(new Request("https://x.test", { headers }))).toBe("2.2.2.2");
  });
});

describe("readLimited", () => {
  it("returns a body within the limit", async () => {
    const bytes = await readLimited(new Response("hello"), 5);
    expect(new TextDecoder().decode(bytes)).toBe("hello");
  });

  it("stops a body over the limit, whatever its headers say", async () => {
    const response = new Response("hello!", { headers: { "content-length": "1" } });
    await expect(readLimited(response, 5)).rejects.toBeInstanceOf(BodyTooLargeError);
  });
});
