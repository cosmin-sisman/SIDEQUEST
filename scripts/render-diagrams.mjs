#!/usr/bin/env node
// Parses and renders every Mermaid block in the repository's Markdown files, in headless
// Chromium, the way GitHub's Mermaid would (docs/architecture/diagram-guide.md → Keeping
// diagrams true). Slow, so it isn't in `pnpm check`: `/pr` runs it when a Mermaid block changes.
//
//   pnpm docs:diagrams [file.md …]      no files: every Markdown file git knows
//
//   exit 0: every block renders. 1: a block fails, printed as file:line and Mermaid's error.
//   2: could not run (no Chromium: `pnpm exec playwright install chromium`, or no network for
//   the Mermaid script).
// Mermaid comes from the jsDelivr CDN, pinned below, so the browser needs network access.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { mermaidBlocks } from "./check-diagrams.mjs";

const MERMAID =
  "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js";

async function main(args) {
  const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
    encoding: "utf8",
  }).trim();
  // Arguments are paths from the current folder; the listing is from the repository root.
  const files = args.length
    ? args.map((a) => relative(root, resolve(a)))
    : execFileSync(
        "git",
        [
          "ls-files",
          "-z",
          "--cached",
          "--others",
          "--exclude-standard",
          "*.md",
        ],
        { cwd: root, encoding: "utf8" },
      )
        .split("\0")
        .filter((p) => p && existsSync(join(root, p)));
  const missing = files.filter((p) => !existsSync(join(root, p)));
  if (missing.length) {
    console.error(
      `diagram render: could not run: no such file ${missing.join(", ")}`,
    );
    return 2;
  }
  const blocks = files.flatMap((path) =>
    mermaidBlocks(readFileSync(join(root, path), "utf8")).map((b) => ({
      path,
      line: b.line,
      code: b.lines.join("\n"),
    })),
  );
  if (!blocks.length) {
    console.log("diagram render: no Mermaid blocks");
    return 0;
  }
  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage();
    await page.setContent(
      `<!doctype html><html><body><script src="${MERMAID}"></script></body></html>`,
    );
    await page.waitForFunction(() => "mermaid" in globalThis, null, {
      timeout: 30_000,
    });
    await page.evaluate(() =>
      globalThis.mermaid.initialize({ startOnLoad: false }),
    );
    let failed = 0;
    for (const [i, b] of blocks.entries()) {
      const error = await page.evaluate(
        async ({ code, id }) => {
          try {
            await globalThis.mermaid.parse(code);
            await globalThis.mermaid.render(id, code);
            return null;
          } catch (e) {
            return String(e?.message ?? e)
              .split("\n")
              .slice(0, 3)
              .join(" ");
          }
        },
        { code: b.code, id: `d${i}` },
      );
      if (error) {
        failed++;
        console.log(`${b.path}:${b.line}: error: ${error}`);
      }
    }
    console.log(
      `diagram render: ${blocks.length} diagrams in ${new Set(blocks.map((b) => b.path)).size} files, ${failed} failed`,
    );
    return failed ? 1 : 0;
  } catch (e) {
    console.error(
      `diagram render: could not run: ${String(e?.message ?? e).split("\n")[0]}`,
    );
    return 2;
  } finally {
    await browser?.close();
  }
}

const started = process.argv[1] && realpathSync(process.argv[1]);
if (started === realpathSync(fileURLToPath(import.meta.url)))
  process.exitCode = await main(process.argv.slice(2));
