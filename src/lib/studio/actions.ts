"use server";

import { updateTag } from "next/cache";
import { CONTENT_PERMISSIONS } from "@/lib/studio/permissions";
import { checkAdmin } from "@/lib/auth/require-admin";
import { CACHE_TAGS } from "@/lib/cache/cache-tags";

/** Makes the public pages show an admin edit at once instead of when their hourly cache ends. */
export async function refreshPublicCatalog(): Promise<void> {
  const admin = await checkAdmin(CONTENT_PERMISSIONS);
  if (!admin.ok) throw new Error("forbidden");
  updateTag(CACHE_TAGS.catalog);
}
