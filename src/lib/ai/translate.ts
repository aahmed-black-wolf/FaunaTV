import "server-only";
import { FinishReason, GoogleGenAI, Type, type GenerateContentResponse } from "@google/genai";
import type { z } from "zod";
import { translateResultSchema, type translateBodySchema } from "@/lib/schemas/api";

const MODEL = "gemini-flash-latest";

const API_KEYS = (process.env.GEMINI_API_KEYS ?? process.env.GEMINI_API_KEY ?? "")
  .split(",")
  .map((key) => key.trim())
  .filter(Boolean);

/** Each key has its own free quota, so the pool starts from the last one that worked. */
let activeKeyIndex = 0;

const SYSTEM_PROMPT = `You are a professional Arabic-to-English localization editor for a cinematic wildlife documentary platform (think Netflix, National Geographic, BBC Earth). You translate admin-entered Arabic content into natural, professional, cinematic English — never a literal word-for-word conversion.

You will receive a JSON object with two arrays:
- "texts": free-form field values. Each item is {"key": <internal field id>, "value": <Arabic text>}. Copy "key" back EXACTLY unchanged — it is an identifier, not content. Translate "value" into English.
- "pairs": short label:value statistic entries (e.g. {"key": "سنوات الهيمنة", "value": "14"}). Both "key" (the label) and "value" are visible display text — translate both into concise English. Keep bare numbers as numbers; only add a unit or word if it is already implied by the Arabic label.

Translation rules:
- Prioritize meaning, register, and cinematic tone over literal accuracy. Example: "ملك الغابة" referring to a lion becomes "The King of the Savannah", NOT "The King of the Forest".
- A word like "أسطورة" should become "Legend", "Myth", or "Icon" depending on which fits the surrounding context best — pick contextually, don't default to one.
- Preserve every line break and paragraph break inside a "value" exactly as given — do not collapse, merge, or add paragraph breaks.
- Preserve markdown formatting characters (e.g. **bold**, *italic*, lists, headings) exactly where they appear.
- Preserve JSON structure, arrays, and any embedded quotation marks inside a "value" — only translate the human-readable text.
- Keep animal species names and the names of real or famous individuals accurate — transliterate proper names correctly, never invent alternate names.
- If a "value" is an empty string, return it as an empty string unchanged.
- Never merge, drop, reorder, or add items — the output arrays must have exactly the same number of items, in the same order, as the input arrays.

Respond with ONLY the JSON object matching the required schema — no commentary.`;

const ENTRY_LIST = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: { key: { type: Type.STRING }, value: { type: Type.STRING } },
    required: ["key", "value"],
  },
};

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: { texts: ENTRY_LIST, pairs: ENTRY_LIST },
  required: ["texts", "pairs"],
};

const REFUSAL_FINISH_REASONS = new Set<FinishReason>([
  FinishReason.SAFETY,
  FinishReason.RECITATION,
  FinishReason.BLOCKLIST,
  FinishReason.PROHIBITED_CONTENT,
  FinishReason.SPII,
  FinishReason.LANGUAGE,
]);

export type TranslateBody = z.infer<typeof translateBodySchema>;

/** The message is written for the admin who asked. Provider details go to the server log. */
export class TranslationError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

async function generate(input: TranslateBody): Promise<GenerateContentResponse> {
  if (API_KEYS.length === 0) throw new TranslationError("لم يتم إعداد مفتاح Gemini API.", 500);

  let lastError: unknown;
  for (let attempt = 0; attempt < API_KEYS.length; attempt += 1) {
    const index = (activeKeyIndex + attempt) % API_KEYS.length;
    try {
      const response = await new GoogleGenAI({ apiKey: API_KEYS[index] }).models.generateContent({
        model: MODEL,
        contents: JSON.stringify(input),
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA,
        },
      });
      activeKeyIndex = index;
      return response;
    } catch (error) {
      lastError = error;
    }
  }
  console.error("[translate] every API key failed", lastError);
  throw new TranslationError("فشل توليد الترجمة. حاول مرة أخرى بعد قليل.", 502);
}

export async function translateArabicToEnglish(input: TranslateBody): Promise<z.infer<typeof translateResultSchema>> {
  const response = await generate(input);

  const finishReason = response.candidates?.[0]?.finishReason;
  if (finishReason && REFUSAL_FINISH_REASONS.has(finishReason)) {
    throw new TranslationError("رفض الذكاء الاصطناعي توليد هذه الترجمة. حاول تعديل النص.", 422);
  }
  if (!response.text) {
    throw new TranslationError("لم يُرجع الذكاء الاصطناعي أي نص قابل للاستخدام.", 502);
  }
  try {
    return translateResultSchema.parse(JSON.parse(response.text));
  } catch {
    throw new TranslationError("تعذّر قراءة استجابة الذكاء الاصطناعي.", 502);
  }
}
