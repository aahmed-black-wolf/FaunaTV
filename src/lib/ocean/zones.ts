
import type { Translator } from "@/i18n/types";

export type OceanZoneId =
  | "surface"
  | "sunlight"
  | "twilight"
  | "midnight"
  | "abyss"
  | "ascent";

export type OceanZoneSpec = {
  id: OceanZoneId;
  depth: number | null;
  tint: string;
};

export const OCEAN_ZONES: readonly OceanZoneSpec[] = [
  { id: "surface", depth: 0, tint: "126 214 238" },
  { id: "sunlight", depth: 200, tint: "86 176 214" },
  { id: "twilight", depth: 1000, tint: "64 132 190" },
  { id: "midnight", depth: 4000, tint: "52 92 158" },
  { id: "abyss", depth: 6000, tint: "68 74 132" },
  { id: "ascent", depth: null, tint: "96 190 220" },
];

export function zoneLabel(t: Translator, id: OceanZoneId): string {
  return t(`ocean.zones.${id}`);
}

export function formatDepth(
  t: Translator,
  depth: number | null,
  numberLocale: string
): string {
  // The surface is named by its label, and the way back up has no depth of its own.
  if (!depth) return "";
  return `${depth.toLocaleString(numberLocale)} ${t("ocean.depthUnit")}`;
}
