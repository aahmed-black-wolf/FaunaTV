import { unstable_cache } from "next/cache";

export const FALLBACK_REVALIDATE_SECONDS = 60;

const marker = unstable_cache(async () => true, ["degraded-render"], {
  revalidate: FALLBACK_REVALIDATE_SECONDS,
});

export async function holdBriefly(): Promise<void> {
  await marker();
}
