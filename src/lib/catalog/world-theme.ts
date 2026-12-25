import { hashSalt } from "@/lib/randomize";
import type { LegendCategory } from "@/types/database";
import type { Translator } from "@/i18n/types";

export type WorldTheme = {
  tint: string;
};

const PALETTES: readonly WorldTheme[] = [
  { tint: "201 169 106" },
  { tint: "86 176 214" },
  { tint: "196 214 224" },
  { tint: "110 189 132" },
  { tint: "214 150 84" },
  { tint: "158 128 214" },
  { tint: "214 104 84" },
];

export function getWorldTheme(worldId: string): WorldTheme {
  const index = Math.abs(hashSalt(worldId)) % PALETTES.length;
  return PALETTES[index];
}

const OCEAN_TINT = "86 176 214";

export function getLegendTheme(
  category: LegendCategory,
  subCategory: string | null
): WorldTheme {
  if (category === "ocean") return { tint: OCEAN_TINT };
  return getWorldTheme(subCategory || category);
}

export type WorldPresentationStat = {
  id: string;
  value: string;
  label: string;
};

export function getWorldPresentationStats(
  worldId: string,
  legendCount: number,
  t: Translator
): WorldPresentationStat[] {
  const documentaries = 4 + (Math.abs(hashSalt(`${worldId}:docs`)) % 9);
  const events = 2 + (Math.abs(hashSalt(`${worldId}:events`)) % 6);

  return [
    { id: "legends", value: String(legendCount), label: t("worldPage.stats.legends") },
    { id: "documentaries", value: `${documentaries}+`, label: t("worldPage.stats.documentaries") },
    { id: "events", value: `${events}+`, label: t("worldPage.stats.events") },
  ];
}
