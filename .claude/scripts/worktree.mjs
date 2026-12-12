#!/usr/bin/env node
// Worktrees for parallel sessions: one branch per worktree under
// <main checkout>/.claude/worktrees/<branch with "/" → "-">.
//
// Claude Code's own `--worktree` / EnterWorktree(name) name the branch
// `worktree-<name>` and cut it from the remote's default branch, but every change here
// needs a convention-named branch from development (main for a hotfix), linked to its
// issue, so worktrees are created here and entered with EnterWorktree(path).
// Policy: .claude/policy/git-workflow.md.
//
//   node .claude/scripts/worktree.mjs new <branch> [--issue <N>] [--base development|main] [--parent] [--dry-run] [--no-setup]
//   node .claude/scripts/worktree.mjs list
//   node .claude/scripts/worktree.mjs remove <branch> [--delete-remote] [--force]
//
// `new --issue` refuses an issue with open sub-issues: a PR from a linked branch closes its
// issue at merge, so a part links its own sub-issue (git-workflow.md → Tickets). `--parent` overrides
// that, for the PR that finishes a parent; `--dry-run` stops after the checks.
//
// A new worktree then runs the root package.json's `worktree:setup` script, when the project has
// one (dependencies, the local keys the gitignored files hold): a project's own steps, so this
// script stays the same in every project the blueprint goes to. `--no-setup` skips it.

import { execFileSync, spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './shared.mjs'

const BRANCH_RE = /^(feat|fix|docs|chore|refactor|perf|test|hotfix)\/[a-z0-9][a-z0-9-]*$/

function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts }).trim()
}

function tryRun(cmd, args, opts = {}) {
  try {
    return run(cmd, args, opts)
  } catch {
    return null
  }
}

function fail(message) {
  console.error(`worktree: ${message}`)
  process.exit(1)
}

// The main checkout is the parent of the shared .git directory, whichever
// worktree this runs from.
function mainCheckout() {
  const common = tryRun('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'])
  if (!common) fail('not inside a git repository')
  return path.dirname(common)
}

function parseArgs(argv) {
  const positional = []
  const flags = {}
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg.startsWith('--')) {
      const key = arg.slice(2)
      const next = argv[i + 1]
      if (next !== undefined && !next.startsWith('--')) {
        flags[key] = next
        i++
      } else {
        flags[key] = true
      }
    } else {
      positional.push(arg)
    }
  }
  return { positional, flags }
}

// `git worktree list --porcelain` → [{ dir, head, branch }]
function worktrees(main) {
  const out = run('git', ['worktree', 'list', '--porcelain'], { cwd: main })
  return out
    .split(/\r?\n\r?\n/)
    .filter(Boolean)
    .map((block) => {
      const entry = {}
      for (const line of block.split(/\r?\n/)) {
        const [key, ...rest] = line.split(' ')
        const value = rest.join(' ')
        if (key === 'worktree') entry.dir = path.resolve(value)
        if (key === 'HEAD') entry.head = value.slice(0, 7)
        if (key === 'branch') entry.branch = value.replace(/^refs\/heads\//, '')
        if (key === 'detached') entry.branch = '(detached)'
      }
      return entry
    })
}

function remoteBranchExists(branch, cwd) {
  return tryRun('git', ['ls-remote', '--exit-code', '--heads', 'origin', branch], { cwd }) !== null
}

function localBranchExists(branch, cwd) {
  return tryRun('git', ['rev-parse', '--verify', '--quiet', `refs/heads/${branch}`], { cwd }) !== null
}

/** The script a new worktree runs: `worktree:setup` when the root package.json has one, else null. */
export function setupScriptOf(packageJson) {
  try {
    const script = JSON.parse(packageJson)?.scripts?.['worktree:setup']
    return typeof script === 'string' && script.trim() ? 'worktree:setup' : null
  } catch {
    return null
  }
}

/** Runs the project's setup in the new worktree; a failure is reported, never fatal. */
function runSetup(dir) {
  const pkg = path.join(dir, 'package.json')
  const script = existsSync(pkg) ? setupScriptOf(readFileSync(pkg, 'utf8')) : null
  if (!script) return { ran: false }
  console.log(`setup: pnpm run ${script}`)
  // On Windows pnpm is pnpm.cmd, which only a shell resolves: without one the spawn fails with ENOENT. `script` is always the literal `worktree:setup` (setupScriptOf), so nothing user-given reaches the shell.
  const result = spawnSync(`pnpm run --silent ${script}`, { cwd: dir, stdio: 'inherit', shell: true })
  if (result.error) console.error(`setup: ${result.error.message}`)
  return { ran: true, ok: result.status === 0, script }
}

// Plain paths listed in .worktreeinclude (gitignored local files such as
// .env.local). Claude Code applies that file only to worktrees it creates.
function copyIncludes(main, dir) {
  const list = path.join(main, '.worktreeinclude')
  if (!existsSync(list)) return []
  const copied = []
  for (const raw of readFileSync(list, 'utf8').split(/\r?\n/)) {
    const entry = raw.trim()
    if (!entry || entry.startsWith('#')) continue
    if (/[*?[\]]/.test(entry)) {
      console.error(`worktree: skipped pattern "${entry}" (only plain paths are copied)`)
      continue
    }
    const from = path.join(main, entry)
    const to = path.join(dir, entry)
    if (!existsSync(from) || existsSync(to)) continue
    mkdirSync(path.dirname(to), { recursive: true })
    copyFileSync(from, to)
    copied.push(entry)
  }
  return copied
}

// A body that says the work comes in several PRs (Romanian or English). Unicode-aware edges:
// `\b` doesn't see a word start before "î".
const IN_PARTS = /(?<![\p{L}\p{N}])(?:part(?:ea)?\s+(?:[1-9]|i{1,3}|întâi|a doua)|în (?:câteva|mai multe) (?:pr-uri|părți)|in (?:several|multiple) (?:prs|parts)|part [1-9] of)(?![\p{L}\p{N}])/iu

/**
 * Whether a branch may link this issue: `refuse` when it has open sub-issues (each part links
 * its own), a `warning` when its body says it is done in parts but has no sub-issues yet.
 * `issue` is `{ number, body, subIssues: [{ number, state, title }] }`.
 */
export function partsGuard(issue) {
  const open = issue.subIssues.filter((s) => s.state === 'OPEN')
  if (open.length)
    return {
      refuse: true,
      message: `#${issue.number} has open sub-issues: ${open.map((s) => `#${s.number} (${s.title})`).join(', ')}. Link the branch to the part you work on (--issue <sub>), not the parent, which the merge would close (git-workflow.md → Tickets). Finishing the parent itself: add --parent.`,
    }
  const parts = issue.body.match(IN_PARTS)
  if (parts) return { refuse: false, warning: `#${issue.number} says it is done in parts ("${parts[0]}") but has no open sub-issues: give each part one (/ticket, --parent ${issue.number}) and link that, or the first merge closes #${issue.number}.` }
  return { refuse: false }
}

/** The issue's body and sub-issues from GitHub, or null when gh can't say. */
function issueParts(number, cwd) {
  // gh fills {owner} and {repo} from the current checkout's remote.
  const query = `query($owner: String!, $repo: String!) { repository(owner: $owner, name: $repo) { issue(number: ${Number(number)}) { number body subIssues(first: 50) { nodes { number state title } } } } }`
  const out = tryRun('gh', ['api', 'graphql', '-F', 'owner={owner}', '-F', 'repo={repo}', '-f', `query=${query}`], { cwd })
  const issue = out && JSON.parse(out).data?.repository?.issue
  return issue ? { number: issue.number, body: issue.body ?? '', subIssues: issue.subIssues.nodes } : null
}

function cmdNew({ positional, flags }) {
  const branch = positional[0]
  if (!branch || !BRANCH_RE.test(branch)) {
    fail('usage: new <type>/<slug> [--issue <N>] [--base development|main] — see .claude/policy/git-workflow.md for names')
  }
  const base = flags.base ?? (branch.startsWith('hotfix/') ? 'main' : 'development')
  if (!['development', 'main'].includes(base)) fail('--base must be development or main')
  const issue = flags.issue
  if (issue !== undefined && !/^\d+$/.test(String(issue))) fail('--issue takes an issue number')

  const main = mainCheckout()
  const dir = path.join(main, '.claude', 'worktrees', branch.replace(/\//g, '-'))

  const existing = worktrees(main).find((w) => w.branch === branch || w.dir === path.resolve(dir))
  if (existing) {
    console.log(`exists: ${existing.dir} (branch ${existing.branch}, ${existing.head})`)
    console.log(`next: EnterWorktree with path "${existing.dir}"`)
    return
  }

  if (issue !== undefined) {
    const parts = issueParts(issue, main)
    if (!parts) console.error(`worktree: couldn't read #${issue}'s sub-issues from GitHub; check yourself that it isn't one part of a bigger ticket`)
    else {
      const guard = partsGuard(parts)
      if (guard.refuse && flags.parent !== true) fail(guard.message)
      if (guard.warning) console.error(`worktree: WARNING ${guard.warning}`)
    }
  }
  if (flags['dry-run'] === true) {
    console.log(`dry run: would create ${dir} on ${branch} from origin/${base}${issue !== undefined ? `, linked to #${issue}` : ''}`)
    return
  }

  run('git', ['fetch', '--quiet', 'origin', base], { cwd: main })

  // An issue links its branch in the issue's Development panel; the branch is
  // created on GitHub from the base and then checked out here. When gh can't
  // (offline, signed out), the branch is cut locally as without an issue, unlinked.
  let linked = false
  const remoteBefore = remoteBranchExists(branch, main)
  if (issue !== undefined && !remoteBefore) {
    try {
      run('gh', ['issue', 'develop', String(issue), '--base', base, '--name', branch], { cwd: main })
      linked = true
    } catch (e) {
      console.error(`worktree: gh issue develop failed (${String(e.stderr || e.message).split('\n')[0].trim()}); cutting ${branch} locally, not linked to #${issue}`)
    }
  }

  if (linked || remoteBefore) {
    run('git', ['fetch', '--quiet', 'origin', branch], { cwd: main })
    if (localBranchExists(branch, main)) {
      run('git', ['worktree', 'add', dir, branch], { cwd: main })
    } else {
      run('git', ['worktree', 'add', '--track', '-b', branch, dir, `origin/${branch}`], { cwd: main })
    }
  } else if (localBranchExists(branch, main)) {
    run('git', ['worktree', 'add', dir, branch], { cwd: main })
  } else {
    run('git', ['worktree', 'add', '--no-track', '-b', branch, dir, `origin/${base}`], { cwd: main })
  }

  const copied = copyIncludes(main, dir)
  const setup = flags['no-setup'] ? { ran: false } : runSetup(dir)
  const head = run('git', ['rev-parse', '--short', 'HEAD'], { cwd: dir })
  const linkNote =
    issue === undefined ? '' : linked ? ` · linked to #${issue}` : remoteBefore ? ` · existing branch (its link: gh issue develop --list ${issue})` : ` · NOT linked to #${issue}`
  console.log(`created: ${dir}`)
  console.log(`branch: ${branch} from origin/${base} @ ${head}${linkNote}`)
  console.log(`copied: ${copied.length ? copied.join(', ') : 'nothing'}`)
  if (setup.ran) console.log(setup.ok ? `setup: ${setup.script} done` : `setup: ${setup.script} FAILED: run \`pnpm run ${setup.script}\` in the worktree`)
  console.log(
    setup.ran && setup.ok
      ? `next: EnterWorktree with path "${dir}"`
      : `next: EnterWorktree with path "${dir}", then install the dependencies (docs/agents/project.md → Project)`,
  )
}

function cmdList() {
  const main = mainCheckout()
  for (const w of worktrees(main)) {
    const dirty = tryRun('git', ['status', '--porcelain'], { cwd: w.dir })
    const changes = dirty === null ? '?' : dirty ? `${dirty.split(/\r?\n/).length} changed` : 'clean'
    const where = path.resolve(w.dir) === path.resolve(main) ? '(main checkout)' : path.relative(main, w.dir)
    console.log(`${w.branch ?? '?'}  ${w.head ?? ''}  ${changes}  ${where}`)
  }
}

function cmdRemove({ positional, flags }) {
  const branch = positional[0]
  if (!branch) fail('usage: remove <branch> [--delete-remote] [--force]')
  if (branch === 'development' || branch === 'main') fail(`refusing to remove ${branch}`)
  const main = mainCheckout()
  const force = flags.force === true
  const current = tryRun('git', ['branch', '--show-current'], { cwd: main })
  if (current === branch) fail(`the main checkout is on ${branch}; switch it to development first`)

  const wt = worktrees(main).find((w) => w.branch === branch)
  if (wt && path.resolve(wt.dir) === path.resolve(main)) fail('refusing to remove the main checkout')

  // Work that exists only here is never thrown away silently.
  if (!force && localBranchExists(branch, main)) {
    if (wt) {
      const dirty = tryRun('git', ['status', '--porcelain'], { cwd: wt.dir })
      if (dirty) fail(`${wt.dir} has uncommitted changes:\n${dirty}\n(commit or discard them, or pass --force)`)
    }
    const hasRemote = tryRun('git', ['rev-parse', '--verify', '--quiet', `refs/remotes/origin/${branch}`], { cwd: main })
    if (hasRemote) {
      const ahead = tryRun('git', ['rev-list', '--count', `origin/${branch}..${branch}`], { cwd: main })
      if (ahead && ahead !== '0') fail(`${branch} has ${ahead} unpushed commit(s) (push them, or pass --force)`)
    } else {
      const merged = tryRun('gh', ['pr', 'list', '--head', branch, '--state', 'merged', '--json', 'number', '--jq', 'length'], { cwd: main })
      if (!(Number(merged) > 0)) fail(`${branch} has no remote branch and no merged PR (pass --force to drop it)`)
    }
  }

  if (wt) {
    try {
      run('git', ['worktree', 'remove', ...(force ? ['--force'] : []), wt.dir], { cwd: main })
    } catch (error) {
      fail(`could not remove ${wt.dir}: ${String(error.stderr || error.message).trim()}\nA session inside it (ExitWorktree, keep) or a dev server may still hold it.`)
    }
    console.log(`removed worktree: ${wt.dir}`)
  }
  if (localBranchExists(branch, main)) {
    run('git', ['branch', '-D', branch], { cwd: main })
    console.log(`deleted local branch: ${branch}`)
  }
  if (flags['delete-remote'] === true && remoteBranchExists(branch, main)) {
    run('git', ['push', '--quiet', 'origin', '--delete', branch], { cwd: main })
    console.log(`deleted remote branch: origin/${branch}`)
  }
  run('git', ['worktree', 'prune'], { cwd: main })
}

// Run as a script only: the tests import partsGuard without starting the CLI.
if (isMain(import.meta.url)) {
  const [command, ...rest] = process.argv.slice(2)
  const args = parseArgs(rest)
  try {
    if (command === 'new') cmdNew(args)
    else if (command === 'list') cmdList()
    else if (command === 'remove') cmdRemove(args)
    else fail('commands: new <branch> [--issue N] [--base development|main] [--parent] [--dry-run] · list · remove <branch> [--delete-remote] [--force]')
  } catch (error) {
    fail(String(error.stderr || error.message).trim())
  }
}
