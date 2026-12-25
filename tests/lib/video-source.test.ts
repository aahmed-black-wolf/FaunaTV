import { describe, expect, it } from "vitest";
import {
  resolveVideoSource,
  videoThumbnail,
  wikimediaLadderCandidates,
} from "@/lib/catalog/video-source";

describe("resolveVideoSource", () => {
  it.each([
    "dQw4w9WgXcQ",
    "https://youtu.be/dQw4w9WgXcQ?t=5",
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=x",
    "https://www.youtube.com/shorts/dQw4w9WgXcQ",
    "https://www.youtube.com/embed/dQw4w9WgXcQ",
  ])("reads the YouTube id from %s", (url) => {
    const source = resolveVideoSource(url);
    expect(source?.provider).toBe("youtube");
    expect(source?.url).toContain("dQw4w9WgXcQ");
  });

  it("plays a direct file in a video element, which is what our own storage will serve", () => {
    expect(resolveVideoSource("https://videos.test/lion.mp4")?.kind).toBe("file");
  });

  it.each([null, "", "javascript:alert(1)", "data:text/html,x"])("refuses %j", (url) => {
    expect(resolveVideoSource(url)).toBeNull();
  });
});

it("never uses a video file as a poster image", () => {
  expect(videoThumbnail("https://a.test/v.mp4", "https://a.test/v.mp4")).toBeNull();
  expect(videoThumbnail(null, "https://a.test/p.webp")).toBe("https://a.test/p.webp");
});

it("offers lower qualities only for Wikimedia files", () => {
  const url = "https://upload.wikimedia.org/wikipedia/commons/a/ab/Lion.webm";
  expect(wikimediaLadderCandidates(url).map((r) => r.height)).toEqual([1080, 720, 480, 360, 240]);
  expect(wikimediaLadderCandidates("https://evil.test/wikipedia/commons/a/ab/Lion.webm")).toEqual([]);
});
