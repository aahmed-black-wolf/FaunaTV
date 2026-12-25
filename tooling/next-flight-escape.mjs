/**
 * Escapes emoji (and every other non-BMP character) in the RSC payload Next.js
 * inlines into the HTML (`self.__next_f.push(...)`). Runs on postinstall and
 * prebuild, because the change lives in node_modules and every install resets
 * it.
 *
 * Why: React carries any string of 1024+ characters as a text row prefixed
 * with its length in UTF-8 bytes. Google's AdSense renderer (the one behind
 * the dashboard preview) replaces every character outside the Basic
 * Multilingual Plane with "??" when it reads the page — an emoji is 4 bytes,
 * "??" is 2 — so every long legend description that carries an emoji comes up
 * short. The parser then reads past the row into the next one, hits a row ID
 * it has already resolved and throws "t.reason.enqueueModel is not a
 * function"; the whole page falls into the error boundary, which is all the
 * preview ever showed. (Verified against the renderer's own view of the
 * payload: emoji -> "??" reproduces 49 of its 50 chunks exactly; the 50th has
 * no non-ASCII text and simply changes between requests.)
 *
 * Written as `🐍`, the emoji never appears in the source for the
 * renderer to mangle, and the string JavaScript evaluates is identical, so a
 * real visitor gets exactly the same data. Only the HTML serialisation of
 * emoji changes.
 *
 * The patch extends Next's own escape step for JSON inlined in <script> tags
 * (`htmlEscapeJsonString`: `&`, `<`, `>`, U+2028/9), where `\uXXXX` is always
 * valid. It matches lone surrogate code units, and JSON.stringify only leaves
 * well-formed pairs raw, so each pair becomes two escapes. Idempotent, and it
 * also upgrades a runtime carrying this script's earlier Arabic-punctuation
 * version. If a Next upgrade changes the minified code it warns and leaves the
 * file alone: the site keeps working; only the AdSense preview would regress.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const TAG = "[patch-next-flight-escape]";

// The lookup table and the regex right after it, as they appear in the
// minified source (keys are JS escapes, values escaped backslashes). Extra
// `"\uXXXX":"\\uXXXX"` entries and extra regex-class characters are left by
// the earlier version of this script; both are normalised away.
const TABLE =
  /(\{"&":"\\\\u0026",">":"\\\\u003e","<":"\\\\u003c","\\u2028":"\\\\u2028","\\u2029":"\\\\u2029")(?:,"\\u[0-9a-f]{4}":"\\\\u[0-9a-f]{4}")*\},([\w$]+)=\/\[&><\\u2028\\u2029[^\]]*\]\/g/g;
const CLASS = "/[&><\\u2028\\u2029\\ud800-\\udfff]/g";
const FALLBACK = '||"\\\\u"+';

let nextDir;
try {
  nextDir = path.dirname(createRequire(import.meta.url).resolve("next/package.json"));
} catch {
  console.warn(`${TAG} next is not installed; nothing to patch.`);
  process.exit(0);
}

const runtimeDir = path.join(nextDir, "dist", "compiled", "next-server");
const esc = (name) => name.replace(/\$/g, "\\$");
let patched = 0;
let already = 0;
let candidates = 0;

for (const name of fs.readdirSync(runtimeDir)) {
  if (!/^app-page.*\.runtime\.(prod|dev)\.js$/.test(name)) continue;
  candidates++;
  const file = path.join(runtimeDir, name);
  const src = fs.readFileSync(file, "utf8");

  const tables = [...src.matchAll(TABLE)];
  if (tables.length !== 1) {
    console.warn(`${TAG} ${name}: expected 1 escape table, found ${tables.length}; left unchanged.`);
    continue;
  }
  const regexVar = tables[0][2];
  const lookupVar = src.slice(0, tables[0].index).match(/([\w$]+)=$/)?.[1];
  if (!lookupVar) {
    console.warn(`${TAG} ${name}: escape table has no variable name; left unchanged.`);
    continue;
  }

  // `.replace(REGEX, x => LOOKUP[x])`, possibly already carrying the fallback.
  const use = new RegExp(
    `\\.replace\\(${esc(regexVar)},([\\w$]+)=>${esc(lookupVar)}\\[\\1\\](\\|\\|"\\\\\\\\u"\\+\\1\\.charCodeAt\\(0\\)\\.toString\\(16\\))?\\)`,
    "g"
  );
  const uses = [...src.matchAll(use)];
  if (uses.length !== 1) {
    console.warn(`${TAG} ${name}: expected 1 use of the escape table, found ${uses.length}; left unchanged.`);
    continue;
  }

  const out = src
    .replace(TABLE, (_, tableBody, v) => `${tableBody}},${v}=${CLASS}`)
    .replace(
      use,
      (_, arg) => `.replace(${regexVar},${arg}=>${lookupVar}[${arg}]${FALLBACK}${arg}.charCodeAt(0).toString(16))`
    );

  if (out === src) {
    already++;
    continue;
  }
  fs.writeFileSync(file, out);
  patched++;
}

if (candidates === 0 || patched + already === 0) {
  console.warn(
    `${TAG} No Next.js runtime was patched. The AdSense preview will show the error page ` +
      "again until this script is updated for this Next.js version."
  );
} else {
  process.stdout.write(`${TAG} ${patched} patched, ${already} already patched (of ${candidates}).\n`);
}
