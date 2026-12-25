import type { useTranslations } from "next-intl";

/** A translator over all messages, for passing `t` into plain functions. */
export type Translator = ReturnType<typeof useTranslations<never>>;
