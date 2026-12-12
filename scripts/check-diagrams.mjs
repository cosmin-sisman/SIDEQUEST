#!/usr/bin/env node
// Drift check for hand-drawn diagrams (docs/architecture/diagram-guide.md → Keeping diagrams
// true). Run by `pnpm check`.
//
//   node scripts/check-diagrams.mjs
//
// It reads the Mermaid blocks of the CONFIG.docs files and checks every name it recognizes
// (a message subject, a route, a workspace path, a package, a host) against that kind's source
// in the code. A source that doesn't exist yet is off. A name drawn before it is built goes on
// a `%% planned: <name>, <name>` line in its block; once it exists, the check asks to remove it.
//   error: a name missing from its source, a planned name that now exists, or a file with a
//          diagram that the index (CONFIG.index) doesn't link → exit 1

import { execFileSync } from "node:child_process";
import { existsSync, globSync, readFileSync, realpathSync } from "node:fs";
import { join, matchesGlob, posix } from "node:path";
import { fileURLToPath } from "node:url";

// packages/contracts once it exists: the registry of every subject and the naming rules
// (docs/adr/0006). Node imports its TypeScript directly (the package is erasable-only).
const contractsEntry = new URL(
  "../packages/contracts/src/index.ts",
  import.meta.url,
);
const contracts = existsSync(fileURLToPath(contractsEntry))
  ? await import(contractsEntry.href)
  : null;

/** A route with its parameters made comparable: `/leads/{id}` and `/leads/:leadId` → `/leads/{}`. */
export const normalizeRoute = (route) =>
  route.replace(/\{[^}]*\}|:[A-Za-z_]\w*/g, "{}").replace(/\/$/, "");

/**
 * Anything that looks like a subject, malformed ones included, so a name that breaks the
 * convention is reported instead of skipped (contracts' findSubjects finds only valid ones).
 */
const SUBJECT = /\b[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)+\.v\d+\b/g;

/**
 * The kinds of names the check recognizes. `source(root)` returns the known names, or null
 * while the source doesn't exist (the kind is off). The one place to adjust when the code
 * gets its contracts package, its OpenAPI document or its compose file.
 */
export const CONFIG = {
  docs: ["docs/architecture/**/*.md"],
  /** Every docs file with a diagram is linked from this index. */
  index: "docs/architecture/README.md",
  kinds: [
    {
      kind: "subject",
      pattern: SUBJECT,
      source: () => (contracts ? contracts.allSubjects() : null),
      invalid: (name) =>
        contracts && !contracts.subjectKind(name)
          ? `subject "${name}" breaks the naming convention (docs/adr/0006): <domain>.<entity>.<fact>.vN, cmd.… or rpc.…`
          : undefined,
    },
    {
      kind: "route",
      pattern: /\/api\/v\d+(?:\/(?:[A-Za-z0-9_{}-]+|:[A-Za-z_]\w*))+/g,
      source: (root) => {
        const file = join(root, "apps/api-gateway/openapi.json");
        return existsSync(file)
          ? new Set(
              Object.keys(
                JSON.parse(readFileSync(file, "utf8")).paths ?? {},
              ).map(normalizeRoute),
            )
          : null;
      },
      // A diagram may name a prefix (`/api/v1/staff`) of the routes it stands for.
      known: (name, names) => {
        const n = normalizeRoute(name);
        return names.has(n) || [...names].some((r) => r.startsWith(`${n}/`));
      },
    },
    {
      kind: "path",
      pattern: /(?<![\w/.-])(?:apps|packages)\/[a-z0-9-]+(?:\/[a-z0-9-]+)*/g,
      source: (root) => ({ has: (p) => existsSync(join(root, p)) }),
    },
    {
      kind: "package",
      pattern: /@[a-z0-9-]+\/[a-z0-9-]+/g,
      source: (root) => {
        const globs = [
          ...readFileSync(join(root, "pnpm-workspace.yaml"), "utf8").matchAll(
            /^\s*-\s*["']?([^"'\s#]+)/gm,
          ),
        ].map((m) => m[1]);
        return new Set(
          globs
            .flatMap((g) => globSync(`${g}/package.json`, { cwd: root }))
            .map((f) => JSON.parse(readFileSync(join(root, f), "utf8")).name),
        );
      },
    },
    {
      kind: "host",
      pattern: /\bhost: ?[a-z0-9-]+/g,
      source: (root) => {
        const file = join(root, "infra/compose/compose.yaml");
        if (!existsSync(file)) return null;
        // The services section only: up to the next top-level key (networks:, volumes:).
        const services = (
          readFileSync(file, "utf8").split(/^services:\s*$/m)[1] ?? ""
        ).split(/^\S/m)[0];
        return new Set(
          [...services.matchAll(/^ {2}([a-z0-9-]+):/gm)].map(
            (m) => `host: ${m[1]}`,
          ),
        );
      },
      normalize: (name) => name.replace(/^host: ?/, "host: "),
    },
  ],
};

/**
 * The Mermaid blocks of a Markdown text: { line (1-based, of the first diagram line), lines,
 * unclosed }. A fence inside another fence (a Markdown example) is text, not a diagram.
 */
export function mermaidBlocks(text) {
  const blocks = [];
  let fence = null; // the open fence: { marker, mermaid block or null }
  String(text)
    .split("\n")
    .forEach((content, i) => {
      const m = content.match(/^\s{0,3}(`{3,}|~{3,})\s*([^`\s]*)\s*$/);
      if (fence === null) {
        if (m)
          fence = {
            marker: m[1],
            block:
              m[2] === "mermaid"
                ? { line: i + 2, lines: [], unclosed: false }
                : null,
          };
      } else if (
        m &&
        !m[2] &&
        m[1][0] === fence.marker[0] &&
        m[1].length >= fence.marker.length
      ) {
        if (fence.block) blocks.push(fence.block);
        fence = null;
      } else fence.block?.lines.push(content);
    });
  if (fence?.block) blocks.push({ ...fence.block, unclosed: true });
  return blocks;
}

/**
 * The problems of one block against the sources ({ kind: names | null }): a list of
 * { line, message }. `line` is the block's first line; it's added to each finding.
 */
export function checkBlock(block, sources, config = CONFIG) {
  const planned = new Set(
    block.lines.flatMap(
      (l) =>
        l
          .match(/^\s*%%\s*planned:\s*(.*)$/)?.[1]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean) ?? [],
    ),
  );
  const problems = block.unclosed
    ? [
        {
          line: block.line - 1,
          message: "the ```mermaid block is never closed",
        },
      ]
    : [];
  for (const {
    kind,
    pattern,
    known = (n, names) => names.has(n),
    normalize = (n) => n,
    invalid = () => undefined,
  } of config.kinds) {
    const names = sources[kind];
    if (!names) continue;
    const plannedHere = new Set([...planned].map(normalize));
    block.lines.forEach((content, i) => {
      if (/^\s*%%/.test(content)) return;
      for (const m of content.matchAll(pattern)) {
        const name = normalize(m[0]);
        const malformed = invalid(name);
        if (malformed) {
          problems.push({ line: block.line + i, message: malformed });
          continue;
        }
        if (known(name, names)) {
          if (plannedHere.has(name))
            problems.push({
              line: block.line + i,
              message: `${kind} "${name}" exists now: remove it from the block's \`%% planned:\` line`,
            });
        } else if (!plannedHere.has(name))
          problems.push({
            line: block.line + i,
            message: `${kind} "${name}" is not in the code: fix the diagram, or add it to a \`%% planned:\` line in this block`,
          });
      }
    });
  }
  return problems;
}

/** The files with a diagram that `indexText` (the index at `indexPath`) doesn't link. */
export function unindexed(files, indexPath, indexText) {
  const dir = posix.dirname(indexPath);
  const linked = new Set(
    [...String(indexText).matchAll(/\]\(([^)\s#]+)/g)].map((m) =>
      posix.normalize(posix.join(dir, m[1])),
    ),
  );
  return files.filter((f) => f !== indexPath && !linked.has(f));
}

function main() {
  const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
    encoding: "utf8",
  }).trim();
  const sources = Object.fromEntries(
    CONFIG.kinds.map((k) => [k.kind, k.source(root)]),
  );
  const files = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { cwd: root, encoding: "utf8" },
  )
    .split("\0")
    .filter(
      (p) =>
        p &&
        CONFIG.docs.some((g) => matchesGlob(p, g)) &&
        existsSync(join(root, p)),
    );
  let errors = 0;
  let blocks = 0;
  const drawn = [];
  for (const path of files) {
    const found = mermaidBlocks(readFileSync(join(root, path), "utf8"));
    if (found.length) drawn.push(path);
    for (const block of found) {
      blocks++;
      for (const p of checkBlock(block, sources)) {
        errors++;
        console.log(`${path}:${p.line}: error: ${p.message}`);
      }
    }
  }
  const index = join(root, CONFIG.index);
  for (const path of unindexed(
    drawn,
    CONFIG.index,
    existsSync(index) ? readFileSync(index, "utf8") : "",
  )) {
    errors++;
    console.log(
      `${path}:1: error: has diagrams but ${CONFIG.index} doesn't link it: add its row to the index`,
    );
  }
  const off = CONFIG.kinds.filter((k) => !sources[k.kind]).map((k) => k.kind);
  console.log(
    `diagram check: ${blocks} diagrams in ${files.length} files, ${errors} errors${off.length ? ` (no source yet: ${off.join(", ")})` : ""}`,
  );
  return errors ? 1 : 0;
}

// Real paths on both sides, so a symlinked path still runs the check.
const started = process.argv[1] && realpathSync(process.argv[1]);
if (started === realpathSync(fileURLToPath(import.meta.url)))
  process.exitCode = main();
