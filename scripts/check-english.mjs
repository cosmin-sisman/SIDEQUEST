#!/usr/bin/env node
// Fails when code, schemas or SQL contain Romanian (.claude/rules/language.md: code, comments,
// identifiers, tables and columns are English). Run by `pnpm check`.
//
//   node scripts/check-english.mjs
//
// It reads every file git knows (tracked, plus new files not ignored) that CONFIG covers.
//   error   a Romanian diacritic (a-breve, a/i-circumflex, s/t-comma and their cedilla forms): exit 1
//   warning a common Romanian word used as an identifier (`pacient`, `programareId`): exit 0
// A line may carry `english-check: allow — <reason>` (a reason is required), for example test
// data that reproduces a real user's text. UI translations live in the CONFIG.exempt files.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { extname, matchesGlob } from "node:path";
import { fileURLToPath } from "node:url";

/** What is checked. The one place to adjust: a new code folder, a new locale folder. */
export const CONFIG = {
  /** Folders whose files are checked; files at the repository root are checked too. */
  roots: ["apps/", "packages/", "infra/", "scripts/", "supabase/"],
  extensions: [
    ".ts",
    ".tsx",
    ".mts",
    ".cts",
    ".js",
    ".jsx",
    ".mjs",
    ".cjs",
    ".json",
    ".prisma",
    ".sql",
    ".toml",
    ".yaml",
    ".yml",
  ],
  exempt: [
    // UI translation files, in any app or package: Romanian by design.
    "**/locales/**",
    // This check and its tests: they hold the marker and the word list they look for.
    "scripts/check-english.mjs",
    "scripts/check-english.test.mjs",
  ],
  /**
   * Romanian words that often become identifiers without diacritics, with their plurals: a
   * warning, not an error. Whole words only, so `contacted` doesn't match `contacte`.
   */
  warnWords: [
    "pacient",
    "pacienti",
    "programare",
    "programari",
    "casierie",
    "sarcina",
    "sarcini",
    "utilizator",
    "utilizatori",
    "contacte",
    "incasare",
    "incasari",
  ],
};

// Built from code points, so this file passes its own check whatever a formatter does to escapes.
const DIACRITICS = new RegExp(
  `[${[0x102, 0x103, 0xc2, 0xe2, 0xce, 0xee, 0x218, 0x219, 0x21a, 0x21b, 0x15e, 0x15f, 0x162, 0x163].map((c) => String.fromCodePoint(c)).join("")}]`,
  "g",
);
const ALLOW = /english-check: allow\b(.*)$/;
const REASON = /^\s*(?:—|-|:)\s*\S/; // `— reason`, `- reason` or `: reason`

/** Whether `path` (relative, forward slashes) is a file the check covers. */
export function isChecked(path, config = CONFIG) {
  const inScope =
    !path.includes("/") || config.roots.some((r) => path.startsWith(r));
  return (
    inScope &&
    config.extensions.includes(extname(path)) &&
    !config.exempt.some((g) => matchesGlob(path, g))
  );
}

/**
 * The words of a line with their 0-based columns, split at camelCase and acronym boundaries:
 * `getAPIProgramare` → get, api, programare.
 */
function words(line) {
  const out = [];
  for (const chunk of line.matchAll(/[A-Za-z]+/g))
    for (const w of chunk[0].matchAll(/[A-Z]+(?![a-z])|[A-Z]?[a-z]+/g))
      out.push({ word: w[0].toLowerCase(), column: chunk.index + w.index });
  return out;
}

/**
 * The findings in one file's text: { errors, warnings }, each `{ line, column, message }`
 * (1-based). A line marked `english-check: allow — <reason>` is skipped.
 */
export function scanText(text, config = CONFIG) {
  const errors = [];
  const warnings = [];
  const warn = new Set(config.warnWords);
  // NFC first: a letter typed as a base letter plus a combining mark becomes one code point.
  String(text)
    .normalize("NFC")
    .split(/\r?\n/)
    .forEach((content, i) => {
      const line = i + 1;
      const allow = content.match(ALLOW);
      if (allow) {
        if (!REASON.test(allow[1]))
          errors.push({
            line,
            column: allow.index + 1,
            message:
              "`english-check: allow` needs a reason: `english-check: allow — <why>`",
          });
        return;
      }
      for (const m of content.matchAll(DIACRITICS))
        errors.push({
          line,
          column: m.index + 1,
          message: `Romanian diacritic "${m[0]}": code, comments, identifiers and schemas are English`,
        });
      const seen = new Set();
      for (const { word, column } of words(content))
        if (warn.has(word) && !seen.has(word)) {
          seen.add(word);
          warnings.push({
            line,
            column: column + 1,
            message: `Romanian word "${word}": name it in English`,
          });
        }
    });
  return { errors, warnings };
}

/** Every file git knows in `cwd`: tracked, plus new ones that aren't ignored. */
function gitFiles(cwd) {
  const out = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    {
      cwd,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    },
  );
  return [...new Set(out.split("\0").filter(Boolean))];
}

function main() {
  // Paths are matched from the repository root, wherever the check is started.
  const cwd = execFileSync("git", ["rev-parse", "--show-toplevel"], {
    encoding: "utf8",
  }).trim();
  let errors = 0;
  let warnings = 0;
  let files = 0;
  for (const path of gitFiles(cwd).filter((p) => isChecked(p))) {
    const full = `${cwd}/${path}`;
    if (!existsSync(full)) continue; // deleted, not yet staged
    files++;
    const found = scanText(readFileSync(full, "utf8"));
    for (const f of found.errors)
      console.log(`${path}:${f.line}:${f.column}: error: ${f.message}`);
    for (const f of found.warnings)
      console.log(`${path}:${f.line}:${f.column}: warning: ${f.message}`);
    errors += found.errors.length;
    warnings += found.warnings.length;
  }
  console.log(
    `english check: ${files} files, ${errors} errors, ${warnings} warnings`,
  );
  return errors ? 1 : 0;
}

// Real paths on both sides, so a symlinked path still runs the check.
const started = process.argv[1] && realpathSync(process.argv[1]);
if (started === realpathSync(fileURLToPath(import.meta.url)))
  process.exitCode = main();
