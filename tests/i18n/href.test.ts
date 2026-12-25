import { expect, it } from "vitest";
import { localizeHref, localizePathname } from "@/i18n/href";

it.each([
  ["/", "/en"],
  ["/blog?page=2#top", "/en/blog?page=2#top"],
  ["/en/blog", "/en/blog"],
  ["/english-lions", "/en/english-lions"],
  ["/studio/videos", "/studio/videos"],
  ["/api/track", "/api/track"],
  ["https://a.test/x", "https://a.test/x"],
  ["//a.test/x", "//a.test/x"],
  ["#top", "#top"],
])("links %s to %s on the English site", (href, expected) => {
  expect(localizeHref(href, "en")).toBe(expected);
});

it("leaves Arabic links without a prefix", () => {
  expect(localizeHref("/blog", "ar")).toBe("/blog");
});

it("switches the language of the current page", () => {
  expect(localizePathname("/en/blog", "ar")).toBe("/blog");
  expect(localizePathname("/en", "ar")).toBe("/");
  expect(localizePathname("/ar/blog", "en")).toBe("/en/blog");
});
