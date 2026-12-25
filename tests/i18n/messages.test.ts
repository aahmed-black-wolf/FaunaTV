import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { clientMessages } from "@/i18n/client-messages";
import ar from "../../messages/ar.json";
import en from "../../messages/en.json";

type Entry = [key: string, value: string];

function flatten(node: unknown, prefix = ""): Entry[] {
  if (node === null || typeof node !== "object") return [[prefix, String(node)]];
  return Object.entries(node).flatMap(([key, value]) =>
    flatten(value, prefix ? `${prefix}.${key}` : key)
  );
}

const argumentsOf = (message: string) =>
  [...new Set([...message.matchAll(/\{(\w+)\s*[,}]/g)].map((match) => match[1]))].sort();

it("has the same keys and arguments in both languages", () => {
  const shape = (messages: unknown) =>
    Object.fromEntries(flatten(messages).map(([key, value]) => [key, argumentsOf(value)]));
  expect(shape(en)).toEqual(shape(ar));
});

it("has no empty message", () => {
  const empty = [...flatten(ar), ...flatten(en)].filter(([, value]) => value.trim() === "");
  expect(empty).toEqual([]);
});

/** Every file that ends up in the browser: "use client" files and all they import. */
function clientFiles(): Map<string, string> {
  const sources = new Map(
    readdirSync("src", { recursive: true, encoding: "utf8" })
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => path.join("src", file))
      .map((file) => [file, readFileSync(file, "utf8")] as const)
  );
  const resolve = (from: string, specifier: string) => {
    const base = specifier.startsWith("@/")
      ? path.join("src", specifier.slice(2))
      : specifier.startsWith(".")
        ? path.join(path.dirname(from), specifier)
        : null;
    return base && [`${base}.ts`, `${base}.tsx`].find((file) => existsSync(file));
  };

  const found = new Map<string, string>();
  const queue = [...sources].filter(([, code]) => /^"use client"/.test(code)).map(([file]) => file);
  while (queue.length > 0) {
    const file = queue.pop()!;
    if (found.has(file)) continue;
    const code = sources.get(file) ?? "";
    found.set(file, code);
    const runtimeCode = code.replace(/^import type [^;]+;/gm, "");
    for (const [, specifier] of runtimeCode.matchAll(/(?:from|import\()\s*"([^"]+)"/g)) {
      const target = resolve(file, specifier);
      if (target) queue.push(target);
    }
  }
  return found;
}

it("sends the browser every namespace that client files read", () => {
  const sent = new Set(Object.keys(clientMessages(ar)));
  const withheld = Object.keys(ar).filter((namespace) => !sent.has(namespace));
  const names = withheld.join("|");
  // Any quoted "namespace.key" counts, because helpers receive the translator as an argument.
  const mention = new RegExp(`["\`](?:${names})\\.[\\w$]|useTranslations\\("(?:${names})\\b`);
  const offenders = [...clientFiles()].filter(([, code]) => mention.test(code)).map(([file]) => file);
  expect(offenders).toEqual([]);
});
