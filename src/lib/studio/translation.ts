import { postJson } from "./http";

export type TextEntry = { key: string; value: string };
export type TranslationInput = { texts: TextEntry[]; pairs?: TextEntry[] };
export type TranslationResult = { texts: Record<string, string>; pairs: Record<string, string> };

const toRecord = (entries: TextEntry[] = []) =>
  Object.fromEntries(entries.map((entry) => [entry.key, entry.value]));

export async function translateToEnglish(input: TranslationInput): Promise<TranslationResult> {
  const data = await postJson<{ texts?: TextEntry[]; pairs?: TextEntry[] }>(
    "/api/localize",
    { texts: input.texts, pairs: input.pairs ?? [] },
    "فشل توليد الترجمة الإنجليزية."
  );
  return { texts: toRecord(data.texts), pairs: toRecord(data.pairs) };
}
