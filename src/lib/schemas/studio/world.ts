import { z } from "zod";
import type { WorldInsert, WorldRow } from "@/types/database";
import { optionalText, requiredText, textOrNull } from "./common";

export const WORLD_LOCALIZED_FIELDS = ["name"] as const;

export const worldSchema = z.object({
  name: requiredText,
  name_en: optionalText,
  cover_image_url: optionalText,
});

export type WorldValues = z.infer<typeof worldSchema>;

export const worldToValues = (world: WorldRow): WorldValues => ({
  name: world.name,
  name_en: world.name_en ?? "",
  cover_image_url: world.cover_image_url ?? "",
});

export const valuesToWorld = (values: WorldValues): WorldInsert => ({
  name: values.name.trim(),
  name_en: textOrNull(values.name_en),
  cover_image_url: textOrNull(values.cover_image_url),
});
