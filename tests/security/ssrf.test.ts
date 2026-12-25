import { beforeEach, describe, expect, it, vi } from "vitest";
import { safeFetch, UnsafeUrlError } from "@/lib/security/ssrf";

const dns = vi.hoisted(() => ({ lookup: vi.fn(), resolve4: vi.fn(), resolve6: vi.fn() }));
vi.mock("node:dns/promises", () => ({ ...dns, default: dns }));

const redirectTo = (location: string) => new Response(null, { status: 302, headers: { location } });

describe("safeFetch", () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    dns.lookup.mockReset().mockImplementation(async (host: string) => [
      { address: host === "internal.test" ? "10.0.0.5" : "93.184.216.34" },
    ]);
  });

  it("returns the response of a public address", async () => {
    fetchMock.mockResolvedValue(new Response("ok"));
    expect(await (await safeFetch("https://public.test/a.png")).text()).toBe("ok");
  });

  it.each([
    "http://127.0.0.1/",
    "http://2130706433/",
    "http://0x7f.1/",
    "http://[::1]/",
    "http://[::ffff:127.0.0.1]/",
    "http://localhost./",
    "http://169.254.169.254/latest/meta-data",
    "http://internal.test/",
    "https://user:pass@public.test/",
    "file:///etc/passwd",
    "not a url",
  ])("refuses %s without a request", async (url) => {
    await expect(safeFetch(url)).rejects.toBeInstanceOf(UnsafeUrlError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuses a public address that redirects to a private one", async () => {
    fetchMock.mockResolvedValueOnce(redirectTo("http://internal.test/secret"));
    await expect(safeFetch("https://public.test/")).rejects.toBeInstanceOf(UnsafeUrlError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("follows a relative redirect", async () => {
    fetchMock.mockResolvedValueOnce(redirectTo("/b")).mockResolvedValueOnce(new Response("b"));
    await safeFetch("https://public.test/a");
    expect(String(fetchMock.mock.calls[1][0])).toBe("https://public.test/b");
  });

  it("gives up on a redirect loop", async () => {
    fetchMock.mockImplementation(async () => redirectTo("https://public.test/"));
    await expect(safeFetch("https://public.test/")).rejects.toBeInstanceOf(UnsafeUrlError);
    expect(fetchMock.mock.calls.length).toBeLessThanOrEqual(4);
  });
});
