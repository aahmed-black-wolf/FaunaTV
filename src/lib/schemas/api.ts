import { z } from "zod";

export const urlBodySchema = z.object({ url: z.string().trim().min(1).max(2048) });

export const articleIdSchema = z.uuid();

const textEntry = z.object({ key: z.string().max(200), value: z.string().max(20_000) });

/** The limits bound what one request can cost at the translation provider. */
export const translateBodySchema = z
  .object({
    texts: z.array(textEntry).max(20).default([]),
    pairs: z.array(textEntry).max(40).default([]),
  })
  .refine(
    ({ texts, pairs }) =>
      [...texts, ...pairs].reduce((size, entry) => size + entry.value.length, 0) <= 40_000
  );

export const legendIdSchema = z.uuid();

export const newAccessCodeSchema = z.object({
  legendId: legendIdSchema,
  durationHours: z.coerce.number().int().min(1).max(720),
  maxRedemptions: z.coerce.number().int().min(1).max(100_000),
  note: z.string().nullish(),
  validUntil: z.iso.datetime({ offset: true }).nullish(),
});

export const accessCodeStatusSchema = z.object({ id: z.uuid(), isActive: z.boolean() });

/** Resolves to null when the body is not JSON or does not match the schema. */
export async function readJson<Schema extends z.ZodType>(
  request: Request,
  schema: Schema
): Promise<z.infer<Schema> | null> {
  const body: unknown = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  return parsed.success ? parsed.data : null;
}

const resultEntries = z.array(z.object({ key: z.string(), value: z.string() })).default([]);

export const translateResultSchema = z.object({ texts: resultEntries, pairs: resultEntries });
