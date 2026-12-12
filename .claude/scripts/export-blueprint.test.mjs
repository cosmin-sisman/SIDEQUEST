// Tests for export-blueprint.mjs: what the blueprint contains, and that no project name leaks.
//   node --test .claude/scripts/
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { after, describe, test } from 'node:test'
import { exportBlueprint, findProjectNames, projectNames } from './export-blueprint.mjs'

const temps = []
const tempDir = () => {
  const dir = mkdtempSync(join(tmpdir(), 'blueprint-test-'))
  temps.push(dir)
  return dir
}
after(() => {
  for (const dir of temps) rmSync(dir, { recursive: true, force: true })
})

const PROJECT_MD = [
  '# Project: acme-shop',
  '',
  '## Project',
  '',
  '| What | Value |',
  '|---|---|',
  '| Project names (kept out of the blueprint export) | `OldShop`, `Acme Corp` |',
  '',
].join('\n')

/** A tiny repository: blueprint files, local state, project docs. */
function fixtureRepo(extra = {}) {
  const root = tempDir()
  const files = {
    'CLAUDE.md': '# Agent guide\n',
    '.gitignore': 'node_modules/\n',
    '.githooks/pre-push': '#!/bin/sh\nexit 0\n',
    '.github/pull_request_template.md': '## What\n',
    '.claude/rules/language.md': '# Language\n',
    '.claude/settings.json': '{}\n',
    '.claude/settings.local.json': '{"secret": true}\n',
    '.claude/orchestrator/ledger.md': 'acme-shop work\n',
    '.claude/worktrees/feat-1/x.md': 'acme-shop\n',
    '.claude/skills/pr/node_modules/x.js': 'x\n',
    '.claude/bootstrap/project.md': '# Project: <name>\n\n| Project names (kept out of the blueprint export) | _TBD_ |\n',
    '.claude/bootstrap/README.md': '# Agent blueprint\n',
    '.claude/bootstrap/CHANGELOG.md': '# Changelog\n',
    '.claude/bootstrap/status.md': '# Project status\n\n**As of:** none yet.\n',
    '.claude/bootstrap/memory-index.md': '# Memory index\n',
    '.claude/bootstrap/orchestrator-archive.md': "# The orchestrator's state, archived\n",
    'docs/agents/project.md': PROJECT_MD,
    'docs/agents/domain.md': '# Domain\n',
    'docs/adr/0001-x.md': '# ADR\n',
    'docs/specs/auth.md': '# Auth\n',
    'docs/architecture/diagram-guide.md': '# Diagram guide\n',
    'docs/architecture/overview.md': '# acme-shop topology\n',
    'scripts/check-english.mjs': '// check\n',
    'scripts/local.mjs': '// local stack\n',
    'apps/web/src/main.ts': 'export {}\n',
    ...extra,
  }
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), content)
  }
  return root
}

describe('projectNames', () => {
  test('the title, the "Project names" row and the remote owner and repo, also without hyphens', () => {
    const names = projectNames(PROJECT_MD, 'git@github.com:acme-org/acme-shop.git')
    for (const n of ['acme-shop', 'acmeshop', 'OldShop', 'Acme Corp', 'acme-org', 'acmeorg']) assert.ok(names.includes(n), n)
  })

  test('https remotes too; the blank template names nothing', () => {
    assert.deepEqual(projectNames('# Project: <name>\n| Project names (kept out) | _TBD_ |', 'https://github.com/acme-org/acme-shop'), ['acme-org', 'acme-shop', 'acmeorg', 'acmeshop'])
    assert.deepEqual(projectNames('# Project: <name>\n', ''), [])
  })
})

describe('exportBlueprint', () => {
  test('ships the blueprint, a blank project.md, the README and CHANGELOG; leaves out state and project docs', () => {
    const root = fixtureRepo()
    const out = join(tempDir(), 'v2')
    const result = exportBlueprint(root, out, projectNames(PROJECT_MD, 'git@github.com:acme-org/acme-shop.git'))
    assert.equal(result.ok, true, JSON.stringify(result))
    for (const f of ['CLAUDE.md', '.githooks/pre-push', '.github/pull_request_template.md', '.claude/rules/language.md', '.claude/settings.json', 'docs/agents/domain.md', 'docs/architecture/diagram-guide.md', 'scripts/check-english.mjs', 'README.md', 'CHANGELOG.md'])
      assert.ok(existsSync(join(out, f)), `missing ${f}`)
    for (const f of ['.claude/settings.local.json', '.claude/orchestrator', '.claude/worktrees', '.claude/skills/pr/node_modules', 'docs/adr', 'docs/specs', 'docs/architecture/overview.md', 'scripts/local.mjs', 'apps'])
      assert.ok(!existsSync(join(out, f)), `should not ship ${f}`)
    assert.match(readFileSync(join(out, 'docs/agents/project.md'), 'utf8'), /^# Project: <name>/)
  })

  test('the memory notes, the archived ledger and the status ship blank, whatever they hold', () => {
    const root = fixtureRepo({
      '.claude/memory/README.md': "# The project's memory notes\n",
      '.claude/memory/MEMORY.md': '- [Shop rules](shop-rules.md) — how acme-shop sells\n',
      '.claude/memory/shop-rules.md': 'acme-shop sells to OldShop clients\n',
      '.claude/orchestrator-archive/README.md': 'Snapshot from acme-shop\n',
      '.claude/orchestrator-archive/ledger.md': 'acme-shop work\n',
      '.claude/orchestrator-archive/briefs/w-1.md': 'acme-shop brief\n',
      'docs/agents/status.md': '# Project status\n\nacme-shop is in phase 2.\n',
    })
    const out = join(tempDir(), 'v2')
    const result = exportBlueprint(root, out, projectNames(PROJECT_MD, 'git@github.com:acme-org/acme-shop.git'))
    assert.equal(result.ok, true, JSON.stringify(result))
    for (const f of ['.claude/memory/shop-rules.md', '.claude/orchestrator-archive/ledger.md', '.claude/orchestrator-archive/briefs'])
      assert.ok(!existsSync(join(out, f)), `should not ship ${f}`)
    assert.equal(readFileSync(join(out, '.claude/memory/README.md'), 'utf8'), "# The project's memory notes\n")
    assert.equal(readFileSync(join(out, '.claude/memory/MEMORY.md'), 'utf8'), '# Memory index\n')
    assert.match(readFileSync(join(out, '.claude/orchestrator-archive/README.md'), 'utf8'), /^# The orchestrator/)
    assert.match(readFileSync(join(out, 'docs/agents/status.md'), 'utf8'), /none yet/)
  })

  test('a project name in a shipped file refuses the export and names the file and line', () => {
    const root = fixtureRepo({ '.claude/skills/pr/SKILL.md': '# pr\nOpen the PR on acme-org/acme-shop.\nLike OldShop did.\n' })
    const out = join(tempDir(), 'v2')
    const result = exportBlueprint(root, out, projectNames(PROJECT_MD, 'git@github.com:acme-org/acme-shop.git'))
    assert.equal(result.ok, false)
    assert.ok(result.problems.some((p) => p.includes('.claude/skills/pr/SKILL.md:2')), result.problems.join('\n'))
    assert.ok(result.problems.some((p) => p.includes('.claude/skills/pr/SKILL.md:3: OldShop')), result.problems.join('\n'))
    assert.ok(!existsSync(out), 'nothing is written when it refuses')
  })

  test('a target that exists and is not empty is refused; an empty one is fine', () => {
    const root = fixtureRepo()
    const full = tempDir()
    writeFileSync(join(full, 'keep.txt'), 'x')
    const refused = exportBlueprint(root, full, [])
    assert.equal(refused.ok, false)
    assert.match(refused.problems[0], /isn't an empty folder/)
    assert.equal(exportBlueprint(root, tempDir(), []).ok, true)
  })
})

describe('findProjectNames', () => {
  test('case-insensitive, skips the project.md template and binary files', () => {
    const dir = fixtureRepo({ 'img.bin': Buffer.from([0, 1, 2, 0x61, 0x63, 0x6d, 0x65]), 'notes.md': 'about ACME-SHOP\n' })
    const hits = findProjectNames(dir, ['acme-shop'])
    assert.ok(hits.includes('notes.md:1: acme-shop'))
    assert.ok(!hits.some((h) => h.startsWith('docs/agents/project.md')))
    assert.ok(!hits.some((h) => h.startsWith('img.bin')))
  })
})
