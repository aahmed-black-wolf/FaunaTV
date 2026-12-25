import { expect, it } from "vitest";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";

it.each(["/studio/videos", "/profile?tab=1#top"])("keeps the internal path %s", (path) => {
  expect(getSafeRedirectPath(path, "/")).toBe(path);
});

it.each([
  null,
  "",
  "https://evil.test",
  "//evil.test",
  "/\\evil.test",
  "/\t/evil.test",
  "javascript:alert(1)",
])("replaces %j with the fallback", (value) => {
  expect(getSafeRedirectPath(value, "/profile")).toBe("/profile");
});
