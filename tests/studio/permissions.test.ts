import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PERMISSIONS, ROLES } from "@/lib/studio/permissions";
import { resolvePermissions } from "@/lib/studio/resolve-permissions";
import { openSections, STUDIO_SECTIONS } from "@/lib/studio/sections";

const labelsFor = (roleId: string) =>
  openSections(resolvePermissions({ role_id: roleId, custom_permissions: null })).map((s) => s.href);

describe("resolvePermissions", () => {
  it("lets a custom list replace the role, even an empty one", () => {
    expect(resolvePermissions({ role_id: "super_admin", custom_permissions: [] })).toEqual([]);
  });

  it("gives nothing to an unknown role", () => {
    expect(resolvePermissions({ role_id: "ghost", custom_permissions: null })).toEqual([]);
  });
});

describe("studio sections", () => {
  it("opens everything for a super admin and nothing without permissions", () => {
    expect(openSections(PERMISSIONS)).toHaveLength(Object.keys(STUDIO_SECTIONS).length);
    expect(openSections([])).toEqual([]);
  });

  it("keeps the admins page to the super admin role", () => {
    const allowed = ROLES.filter((role) => labelsFor(role.id).includes("/studio/admins"));
    expect(allowed.map((role) => role.id)).toEqual(["super_admin"]);
  });

  it("has one page under /studio for every section", () => {
    const folders = readdirSync("src/app/studio/(dashboard)", { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `/studio/${entry.name}`);
    const hrefs = Object.values(STUDIO_SECTIONS).map((section) => section.href);
    expect(["/studio", ...folders].sort()).toEqual([...hrefs].sort());
  });
});
