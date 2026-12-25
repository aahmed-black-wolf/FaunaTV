import { z } from "zod";
import { isValidTimestamp } from "@/lib/catalog/youtube";

export const requiredText = z.string().trim().min(1, "هذا الحقل مطلوب.");
export const optionalText = z.string();

/** An empty input means "no value", which the database stores as null. */
export const textOrNull = (value: string): string | null => value.trim() || null;

export const optionalTimestamp = z
  .string()
  .refine((value) => !value.trim() || isValidTimestamp(value), "اكتب الوقت بصيغة 12:34.");
