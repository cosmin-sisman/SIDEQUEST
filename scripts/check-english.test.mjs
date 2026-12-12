// Tests for check-english.mjs. Fixtures with Romanian letters are built from code points, so
// this file passes the check it tests.
import { describe, expect, test } from "vitest";
import { CONFIG, isChecked, scanText } from "./check-english.mjs";

const ch = (code) => String.fromCodePoint(code);
const aBreve = ch(0x103);
const sComma = ch(0x219);
const tComma = ch(0x21b);
const tCedilla = ch(0x163);
const capIHat = ch(0xce);

describe("which files are checked", () => {
  test("code, schemas, SQL and config in the code folders and at the root", () => {
    for (const p of [
      "apps/api-gateway/src/main.ts",
      "apps/web/crm-web/src/App.tsx",
      "packages/common/src/index.ts",
      "apps/services/contacts-service/prisma/schema.prisma",
      "supabase/migrations/0001_init.sql",
      "supabase/config.toml",
      "infra/compose/compose.yaml",
      "scripts/local.mjs",
      "eslint.config.js",
      "apps/web/crm-web/src/Button.jsx",
      "apps/web/crm-web/vite.config.mts",
      "packages/common/package.json",
    ])
      expect(isChecked(p), p).toBe(true);
  });

  test("UI translations, docs, agent files and other file types are not", () => {
    for (const p of [
      "apps/web/crm-web/src/locales/ro/common.json",
      "apps/web/crm-web/src/locales/ro.ts",
      "packages/ui/src/locales/ro/buttons.json",
      "packages/ui/src/locales/ro.ts",
      "docs/specs/auth.md",
      ".github/ISSUE_TEMPLATE/bug.md",
      ".claude/scripts/gh-meta.mjs",
      "apps/web/crm-web/README.md",
      "apps/web/crm-web/public/logo.svg",
    ])
      expect(isChecked(p), p).toBe(false);
  });

  test("the exempt list is the one place to add a locale folder", () => {
    const config = {
      ...CONFIG,
      exempt: [...CONFIG.exempt, "packages/i18n/**"],
    };
    expect(isChecked("packages/i18n/src/ro.ts")).toBe(true);
    expect(isChecked("packages/i18n/src/ro.ts", config)).toBe(false);
  });
});

describe("what a file may contain", () => {
  test("a diacritic in an identifier, a comment or a column is an error, with line and column", () => {
    const text = [
      "const total = 1",
      `const pl${aBreve}tit = 2`,
      `// calculeaz${aBreve} totalul`,
      `create table invoices (sum${aBreve} int, ${tComma}ara text);`,
    ].join("\n");
    const { errors } = scanText(text);
    expect(errors.map((e) => [e.line, e.column])).toEqual([
      [2, 9],
      [3, 13],
      [4, 27],
      [4, 34],
    ]);
    expect(errors[0].message).toMatch(/Romanian diacritic/);
  });

  test("a letter typed as a base letter plus a combining mark counts too", () => {
    const decomposed = `const x = "s${ch(0x326)}a${ch(0x306)}"`; // s + comma below, a + breve
    expect(scanText(decomposed).errors).toHaveLength(2);
  });

  test("every Romanian letter counts, the cedilla forms and capitals too", () => {
    for (const c of [aBreve, sComma, tComma, tCedilla, capIHat])
      expect(scanText(`x${c}`).errors).toHaveLength(1);
  });

  test("English code passes", () => {
    expect(
      scanText('export const paid = (invoice) => invoice.status === "paid"\n'),
    ).toEqual({ errors: [], warnings: [] });
  });

  test("a line marked with a reason passes; a mark without a reason is an error", () => {
    const marked = `const title = "Infrastructur${aBreve}" // english-check: allow — a real issue title as test data`;
    expect(scanText(marked)).toEqual({ errors: [], warnings: [] });
    expect(
      scanText(`const t = "${aBreve}" // english-check: allow - fixture`)
        .errors,
    ).toEqual([]);
    const bare = scanText(`const t = "${aBreve}" // english-check: allow`);
    expect(bare.errors.map((e) => e.message)).toEqual([
      "`english-check: allow` needs a reason: `english-check: allow — <why>`",
    ]);
  });

  test("a marked line passes in a CRLF file too (a Windows checkout)", () => {
    const crlf = `const a = 1\r\nconst t = "${aBreve}" // english-check: allow — a proper name\r\n`;
    expect(scanText(crlf)).toEqual({ errors: [], warnings: [] });
  });

  test("common Romanian identifier words warn, once per line, not English look-alikes", () => {
    const { errors, warnings } = scanText(
      [
        "const pacientId = getPacient(programare)",
        "type Utilizator = { contacte: string[] }",
        "const contacted = sarcinaDone",
        "const contacts = 1",
      ].join("\n"),
    );
    expect(errors).toEqual([]);
    expect(warnings.map((w) => [w.line, w.message])).toEqual([
      [1, 'Romanian word "pacient": name it in English'],
      [1, 'Romanian word "programare": name it in English'],
      [2, 'Romanian word "utilizator": name it in English'],
      [2, 'Romanian word "contacte": name it in English'],
      [3, 'Romanian word "sarcina": name it in English'],
    ]);
  });

  test("plurals and acronym-prefixed names warn too, at the word's own column", () => {
    const { warnings } = scanText(
      [
        "create table pacienti (id int);",
        "const programariList = getAPIProgramare()",
        "// contacted the contacte list",
      ].join("\n"),
    );
    expect(warnings.map((w) => [w.line, w.column, w.message])).toEqual([
      [1, 14, 'Romanian word "pacienti": name it in English'],
      [2, 7, 'Romanian word "programari": name it in English'],
      [2, 30, 'Romanian word "programare": name it in English'],
      [3, 18, 'Romanian word "contacte": name it in English'],
    ]);
  });
});
