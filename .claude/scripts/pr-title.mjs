#!/usr/bin/env node
// Checks a pull request title against the convention in .claude/policy/git-workflow.md:
//   <type>(<scope>): <summary> [#N, #M]   ≤ 72 chars, the bracket = exactly the issues the
//                                          description closes or refs, none when it names none
//   release-vX.Y.Z: <summary> [#a, #b]    release PRs (development → main), no length limit;
//                                          the version from release-version.mjs
//   chore: sync main into development     the sync after a hotfix, exempt
//
//   node .claude/scripts/pr-title.mjs "<title>" <body-file>   before `gh pr create` (/pr)
//   node .claude/scripts/pr-title.mjs <PR number>             an open PR, through gh (/ship)
//
//   exit 0: ok (or exempt). 1: the title breaks the rule, the message says what to change.
//   2: could not check (bad arguments, gh failed): fix the call, never the title.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { isMain } from './shared.mjs'

export const TYPES = ['feat', 'fix', 'docs', 'chore', 'refactor', 'perf', 'test', 'build', 'ci', 'revert']
const CONVENTIONAL = new RegExp(`^(${TYPES.join('|')})(\\([a-z0-9-]+\\))?!?: \\S.*$`)
const RELEASE = /^release-v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*): \S.*$/
const SUFFIX = /\s\[(#\d+(?:, #\d+)*)\]$/
const MAX = 72

/** The issue numbers the description closes or refs, ascending, deduplicated. */
export const referencedIssues = (body) => issueRefs(body, /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?|refs?)\b:?\s+((?:#\d+[\s,]*(?:and\s+)?)+)/gi)

/** The issue numbers the description closes (`Closes`, `Fixes`, `Resolves`; never `Refs`), ascending. */
export function closingIssues(body, repo = null) {
  // As GitHub reads it: one issue per keyword (`Fixes #5, #3` closes #5 only). With `repo`
  // (`owner/name`), `owner/name#N` and the issue's URL count too; other repositories never do.
  const target = String.raw`(?:([\w.-]+\/[\w.-]+)?#(\d+)|https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/issues\/(\d+))`
  const re = new RegExp(String.raw`\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\b:?\s+${target}`, 'gi')
  const found = new Set()
  for (const m of String(body ?? '').matchAll(re)) {
    const [owner, n] = m[2] ? [m[1], m[2]] : [m[3], m[4]]
    if (!owner || (repo && owner.toLowerCase() === repo.toLowerCase())) found.add(Number(n))
  }
  return [...found].sort((a, b) => a - b)
}

function issueRefs(body, re) {
  const found = new Set()
  for (const m of String(body ?? '').matchAll(re)) for (const n of m[1].matchAll(/#(\d+)/g)) found.add(Number(n[1]))
  return [...found].sort((a, b) => a - b)
}

/**
 * What is wrong with `title` given the PR's `body`: a list of problems, empty when it is fine.
 * `release` → the PR goes development → main.
 */
export function checkTitle(title, body, { release = false } = {}) {
  const t = String(title ?? '').trim()
  if (/^chore: sync main into development$/.test(t)) return []
  if (/^(?:build|chore)\(deps(?:-dev)?\): /.test(t)) return [] // Dependabot
  const problems = []
  const suffix = t.match(SUFFIX)
  const head = suffix ? t.slice(0, suffix.index) : t
  if (release) {
    if (!RELEASE.test(head)) problems.push('a release title is `release-vX.Y.Z: <summary> [#a, #b]` (the version: node .claude/scripts/release-version.mjs)')
  } else {
    if (!CONVENTIONAL.test(head)) problems.push(`not \`<type>(<scope>): <summary>\` with type one of ${TYPES.join(', ')}`)
    else if (/[A-Z]/.test(head.split(': ')[1]?.[0] ?? '')) problems.push('the summary starts lowercase')
    if (/\.$/.test(head)) problems.push('no final period')
    if (t.length > MAX) problems.push(`${t.length} chars, the limit is ${MAX} with the suffix: shorten the summary, never the issue list`)
  }
  const want = referencedIssues(body)
  const have = suffix ? suffix[1].split(', ').map((s) => Number(s.slice(1))) : []
  const fmt = (list) => (list.length ? `[${list.map((n) => `#${n}`).join(', ')}]` : 'no suffix')
  const sameSet = want.length === have.length && want.every((n) => have.includes(n))
  if (!sameSet) problems.push(`the suffix must list exactly the issues the description closes or refs: want ${fmt(want)}, have ${fmt(have)}`)
  else if (have.join() !== want.join()) problems.push(`list the issues ascending: ${fmt(want)}`)
  return problems
}

function main(argv) {
  let title, body, release
  try {
    if (argv.length === 1 && /^\d+$/.test(argv[0])) {
      const pr = JSON.parse(execFileSync('gh', ['pr', 'view', argv[0], '--json', 'title,body,baseRefName,headRefName'], { encoding: 'utf8' }))
      ;({ title, body } = pr)
      release = pr.baseRefName === 'main' && pr.headRefName === 'development'
    } else if (argv.length === 2) {
      title = argv[0]
      body = readFileSync(argv[1], 'utf8')
      release = /^release-/.test(title)
    } else {
      console.error('usage: pr-title.mjs "<title>" <body-file> | pr-title.mjs <PR number>')
      return 2
    }
  } catch (e) {
    console.error(`pr-title: could not check: ${String(e.stderr || e.message).split('\n')[0]}`)
    return 2
  }
  const problems = checkTitle(title, body, { release })
  if (!problems.length) {
    console.log('title: ok')
    return 0
  }
  console.log(`title: "${title}"\n${problems.map((p) => `- ${p}`).join('\n')}`)
  return 1
}

if (isMain(import.meta.url)) process.exitCode = main(process.argv.slice(2))
