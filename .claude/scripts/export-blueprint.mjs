#!/usr/bin/env node
// Exports this repo's agent system as a generic blueprint (.claude/bootstrap/README.md), into
// a new folder. Nothing project-specific goes out: the export ships a blank
// docs/agents/project.md, leaves out local state and project docs, and refuses to write when
// a project name appears anywhere in it.
//
//   node .claude/scripts/export-blueprint.mjs --dir <path>   (export-blueprint.sh calls it)
//
// The names come from the current docs/agents/project.md: its title, its "Project names" row,
// and the GitHub owner and repository of `origin`. They are never written here.
//
//   exit 0: exported. 1: refused (a project name in a file, or a target folder that isn't
//   empty): the message lists why. 2: could not run (bad arguments, missing files).
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative, sep } from 'node:path'
import { isMain } from './shared.mjs'

/** What the blueprint is, relative to the repository root. A missing entry is skipped. */
export const MANIFEST = [
  'CLAUDE.md',
  '.gitignore',
  '.worktreeinclude',
  '.githooks',
  '.github',
  '.claude',
  '.vscode',
  'docs/agents',
  // The diagram rules every project follows; the diagrams themselves are project content.
  'docs/architecture/diagram-guide.md',
  // The spec template every domain spec starts from.
  'docs/specs/TEMPLATE.md',
  // Generic repository checks (README → Repository checks): wired through package.json scripts.
  'scripts/check-english.mjs',
  'scripts/check-english.test.mjs',
  'scripts/check-diagrams.mjs',
  'scripts/check-diagrams.test.mjs',
  'scripts/render-diagrams.mjs',
]

/** Local state and project content inside the manifest's folders: never exported. */
export const EXCLUDED = [
  /^\.claude\/settings\.local\.json$/,
  /^\.claude\/worktrees(\/|$)/,
  /^\.claude\/orchestrator(\/|$)/,
  // The project's memory notes and its archived ledger. The notes' README ships as it is (it holds
  // no project facts); MEMORY.md and the archive's README ship blank, from GENERATED.
  /^\.claude\/memory\/(?!README\.md$)./,
  /^\.claude\/orchestrator-archive\/./,
  /(^|\/)node_modules(\/|$)/,
  /(^|\/)\.DS_Store$/,
]

/** Files the export writes from the bootstrap: target path → source path. */
export const GENERATED = {
  'docs/agents/project.md': '.claude/bootstrap/project.md',
  'README.md': '.claude/bootstrap/README.md',
  'CHANGELOG.md': '.claude/bootstrap/CHANGELOG.md',
  'docs/agents/status.md': '.claude/bootstrap/status.md',
  '.claude/memory/MEMORY.md': '.claude/bootstrap/memory-index.md',
  '.claude/orchestrator-archive/README.md': '.claude/bootstrap/orchestrator-archive.md',
}

/** The blank template may name nothing, but it is the one file whose job is to hold names later. */
const NAME_CHECK_SKIP = new Set(['docs/agents/project.md'])

const posixPath = (p) => p.split(sep).join('/')

/**
 * The names that mark this project: the project.md title, every name in its "Project names"
 * row, and the GitHub owner and repository of `remoteUrl`. Each also without its hyphens.
 */
export function projectNames(projectMd, remoteUrl = '') {
  const names = new Set()
  const title = /^# Project: (.+)$/m.exec(projectMd)?.[1]?.trim()
  if (title && !title.startsWith('<')) names.add(title)
  const row = /^\| Project names[^|]*\|([^\n]*)\|\s*$/m.exec(projectMd)?.[1] ?? ''
  for (const m of row.matchAll(/`([^`]+)`/g)) names.add(m[1].trim())
  const remote = /[:/]([^/:]+)\/([^/]+?)(?:\.git)?\/?$/.exec(remoteUrl.trim())
  if (remote) {
    names.add(remote[1])
    names.add(remote[2])
  }
  for (const name of [...names]) if (name.includes('-')) names.add(name.replaceAll('-', ''))
  return [...names].filter((n) => n.length >= 4 && !/^_?TBD_?$/i.test(n))
}

/** Every file under `dir`, as posix paths relative to it. */
function filesUnder(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? filesUnder(path, base) : [posixPath(relative(base, path))]
  })
}

const isText = (buffer) => !buffer.subarray(0, 8000).includes(0)

/**
 * Where a project name appears in the exported tree: `file:line: name`, one per hit.
 * Case-insensitive; binary files are skipped.
 */
export function findProjectNames(dir, names) {
  if (!names.length) return []
  const patterns = names.map((n) => ({ name: n, re: new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }))
  const hits = []
  for (const file of filesUnder(dir)) {
    if (NAME_CHECK_SKIP.has(file)) continue
    const buffer = readFileSync(join(dir, file))
    if (!isText(buffer)) continue
    buffer
      .toString('utf8')
      .split('\n')
      .forEach((line, i) => {
        for (const { name, re } of patterns) if (re.test(line)) hits.push(`${file}:${i + 1}: ${name}`)
      })
  }
  return hits
}

/** Copies the manifest from `root` into `dir` (which must exist and be empty), then the generated files. */
export function stageBlueprint(root, dir) {
  for (const entry of MANIFEST) {
    const source = join(root, entry)
    if (!existsSync(source)) continue
    cpSync(source, join(dir, entry), {
      recursive: true,
      filter: (src) => !EXCLUDED.some((re) => re.test(posixPath(relative(root, src)))),
    })
  }
  for (const [target, source] of Object.entries(GENERATED)) {
    const from = join(root, source)
    if (!existsSync(from)) throw new Error(`missing ${source}`)
    mkdirSync(dirname(join(dir, target)), { recursive: true })
    writeFileSync(join(dir, target), readFileSync(from))
  }
}

/**
 * Exports the blueprint from `root` into `target`, which must not exist or be an empty folder.
 * @returns {{ ok: true, files: number } | { ok: false, problems: string[] }}
 */
export function exportBlueprint(root, target, names) {
  if (existsSync(target) && (!statSync(target).isDirectory() || readdirSync(target).length > 0))
    return { ok: false, problems: [`${target} exists and isn't an empty folder: pick a new one`] }
  const stage = mkdtempSync(join(tmpdir(), 'blueprint-'))
  try {
    stageBlueprint(root, stage)
    const hits = findProjectNames(stage, names)
    if (hits.length) return { ok: false, problems: hits.map((h) => `project name in ${h}`) }
    mkdirSync(target, { recursive: true })
    cpSync(stage, target, { recursive: true })
    return { ok: true, files: filesUnder(target).length }
  } finally {
    rmSync(stage, { recursive: true, force: true })
  }
}

function main(argv) {
  if (argv.length !== 2 || argv[0] !== '--dir') {
    console.error('usage: export-blueprint.mjs --dir <path>')
    return 2
  }
  let root, names
  try {
    root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
    const remote = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: root, encoding: 'utf8' }).trim()
    names = projectNames(readFileSync(join(root, 'docs/agents/project.md'), 'utf8'), remote)
  } catch (e) {
    console.error(`export-blueprint: could not run: ${String(e.stderr || e.message).split('\n')[0]}`)
    return 2
  }
  try {
    const result = exportBlueprint(root, argv[1], names)
    if (!result.ok) {
      console.error(`export-blueprint: refused\n${result.problems.map((p) => `- ${p}`).join('\n')}`)
      return 1
    }
    console.log(`blueprint: ${argv[1]} (${result.files} files; checked for ${names.length} project names)`)
    return 0
  } catch (e) {
    console.error(`export-blueprint: could not run: ${String(e.message).split('\n')[0]}`)
    return 2
  }
}

if (isMain(import.meta.url)) process.exitCode = main(process.argv.slice(2))
