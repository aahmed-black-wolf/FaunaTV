import { describe, expect, it } from "vitest";
import { adsAllowedOnPath } from "@/lib/seo/content-quality";

describe("adsAllowedOnPath", () => {
  it.each(["/", "/en", "/blog", "/blog/flaco", "/en/legends/lolong", "/ocean", "/animals", "/premiumish"])(
    "allows ads on %s",
    (path) => expect(adsAllowedOnPath(path)).toBe(true)
  );

  it.each(["/login", "/en/profile", "/premium/plans", "/legend/Scarface", "/en/ocean/orca", "/world/x", "/animals/lion"])(
    "keeps ads off %s",
    (path) => expect(adsAllowedOnPath(path)).toBe(false)
  );
});
