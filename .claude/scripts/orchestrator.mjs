#!/usr/bin/env node
// The orchestrator role (.claude/skills/orchestrate/SKILL.md): which session holds
// it, and the hooks that make every session aware of it.
//
// State lives in <main checkout>/.claude/orchestrator/ (gitignored):
//   session.json  { sessionId, name, since } — written by /orchestrate
//   ledger.md     the orchestrator's task board
//   identity.json { login, at, account } — the GitHub login for the SessionStart line, cached
//                 10 min and only for the same gh account (the hosts.yml it read)
//
//   node .claude/scripts/orchestrator.mjs claim <session-id> <name> [--force]
//   node .claude/scripts/orchestrator.mjs release
//   node .claude/scripts/orchestrator.mjs status
//   node .claude/scripts/orchestrator.mjs hook session-start   SessionStart hook (stdin JSON)
//   node .claude/scripts/orchestrator.mjs hook guard           PreToolUse hook (stdin JSON)

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// The shell parser lives in guards.mjs. settings.json checks each hook script on its own, so a
// checkout without guards.mjs must not make this guard fail open: then every command is refused.
const guards = await import('./guards.mjs').catch(() => null)

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const LEDGER_TEMPLATE = `# Orchestrator ledger

Kept by the orchestrator session (\`/orchestrate\`), gitignored. One row per task, newest first.
Statuses: queued · briefed · working · question · review · revise · merging · done · cancelled.

## Tasks

| Task | Issue | Branch (worktree) | Worker | Port | Status | Next | Updated |
|---|---|---|---|---|---|---|---|

## Waiting for the owner

## Log
`

function git(args, cwd) {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return null
  }
}

function norm(p) {
  const resolved = path.resolve(p)
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved
}

function within(child, parent) {
  const c = norm(child)
  const p = norm(parent)
  return c === p || c.startsWith(p + path.sep)
}

// The main checkout is the parent of the shared .git directory; worktrees
// under .claude/worktrees/ resolve to the same one.
function checkout(cwd) {
  const common = git(['rev-parse', '--path-format=absolute', '--git-common-dir'], cwd)
  if (!common) return null
  const gitDir = git(['rev-parse', '--path-format=absolute', '--git-dir'], cwd)
  const main = path.dirname(common)
  const top = git(['rev-parse', '--show-toplevel'], cwd)
  return {
    main,
    top: top ? path.resolve(top) : main,
    inWorktree: gitDir !== null && norm(gitDir) !== norm(common),
    branch: git(['branch', '--show-current'], cwd) || '(detached)',
  }
}

function stateDir(main) {
  return path.join(main, '.claude', 'orchestrator')
}

function readState(main) {
  const file = path.join(stateDir(main), 'session.json')
  if (!existsSync(file)) return null
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    return null
  }
}

function readStdinJson() {
  try {
    return JSON.parse(readFileSync(0, 'utf8') || '{}')
  } catch {
    return {}
  }
}

function fail(message) {
  console.error(`orchestrator: ${message}`)
  process.exit(1)
}

function cmdClaim(args) {
  const force = args.includes('--force')
  const [sessionId, ...nameParts] = args.filter((a) => a !== '--force')
  const name = nameParts.join(' ').trim()
  if (!sessionId || !UUID_RE.test(sessionId)) {
    fail(`"${sessionId ?? ''}" is not a session id — the skill passes \${CLAUDE_SESSION_ID}; if it was not substituted, the guard cannot be armed`)
  }
  if (!name || /[\r\n]/.test(name)) fail('usage: claim <session-id> <name as ListAgents shows it>')

  const co = checkout(process.cwd())
  if (!co) fail('not inside a git repository')
  if (co.inWorktree) fail(`the orchestrator runs from the main checkout (${co.main}), not from a worktree`)

  const current = readState(co.main)
  if (current && current.sessionId !== sessionId && !force) {
    fail(`the role is held by ${current.name} since ${current.since}. Check ListAgents: if that session is gone, rerun with --force; if it is live, ask the owner`)
  }

  mkdirSync(stateDir(co.main), { recursive: true })
  const since = current?.sessionId === sessionId ? current.since : new Date().toISOString()
  writeFileSync(path.join(stateDir(co.main), 'session.json'), JSON.stringify({ sessionId, name, since }, null, 2) + '\n')
  const ledger = path.join(stateDir(co.main), 'ledger.md')
  if (!existsSync(ledger)) writeFileSync(ledger, LEDGER_TEMPLATE)
  console.log(`claimed: ${name} (${sessionId.slice(0, 8)}) since ${since}`)
  console.log(`ledger: ${ledger}`)
}

function cmdRelease() {
  const co = checkout(process.cwd())
  if (!co) fail('not inside a git repository')
  const file = path.join(stateDir(co.main), 'session.json')
  if (!existsSync(file)) {
    console.log('no orchestrator was recorded')
    return
  }
  rmSync(file)
  console.log('released: no orchestrator is recorded now (the ledger stays)')
}

function cmdStatus() {
  const co = checkout(process.cwd())
  if (!co) fail('not inside a git repository')
  const state = readState(co.main)
  console.log(state ? `orchestrator: ${state.name} (${state.sessionId.slice(0, 8)}) since ${state.since}` : 'orchestrator: none recorded')
  const ledger = path.join(stateDir(co.main), 'ledger.md')
  console.log(existsSync(ledger) ? readFileSync(ledger, 'utf8').trim() : 'ledger: none yet')
}

const IDENTITY_TTL_MS = 10 * 60 * 1000

/** The logins listed in `docs/agents/project.md` → `## Maintainers` (backticked, first column). */
export function maintainers(projectMd) {
  const section = String(projectMd ?? '').split(/^## Maintainers\s*$/m)[1]?.split(/^## /m)[0] ?? ''
  return [...section.matchAll(/^\|\s*`([A-Za-z0-9-]+)`\s*\|/gm)].map((m) => m[1])
}

/**
 * The line that says who this session works for. `login`: the GitHub login (null when gh is not
 * authenticated or unreachable with nothing cached), `stale`: it came from an old cache,
 * `gitName`: `git config user.name`, `listed`: the maintainers (empty: none recorded yet).
 */
export function identityLine({ login, stale = false, gitName, listed = [] }) {
  const warnings = []
  if (!login) warnings.push('`gh` is not authenticated or GitHub is unreachable: ask the person for their GitHub login before recording a decision')
  else if (listed.length && !listed.includes(login)) warnings.push(`\`${login}\` is not in docs/agents/project.md → Maintainers: their approvals aren't recorded there yet`)
  if (!gitName) warnings.push('`git config user.name` is empty: commits would carry no author name')
  const who = login ? `GitHub \`${login}\`${stale ? ' (cached, GitHub unreachable)' : ''}` : 'GitHub login unknown'
  const head = `Person: ${who}, git user.name "${gitName || ''}". Record decisions as "Decided by \`<login>\`, <YYYY-MM-DD>", never a bare @login.`
  return [head, ...warnings.map((w) => `Warning: ${w}.`)].join('\n')
}

/**
 * Which GitHub login the session works for, given the cache and the active gh account.
 * `account`: a key of the gh account file (null: gh has no account, so nobody is logged in).
 * `fetch()`: asks GitHub, returns the login or throws. Returns { login, stale, write }.
 * The cache only counts for the same account: a logout or an account switch changes the key.
 */
export function resolveLogin({ cached, account, now, fetch }) {
  if (!account) return { login: null, stale: false, write: null }
  const same = cached?.login && cached.account === account
  if (same && now - cached.at < IDENTITY_TTL_MS) return { login: cached.login, stale: false, write: null }
  try {
    const login = fetch()
    if (login) return { login, stale: false, write: { login, at: now, account } }
  } catch {
    // offline, or the token was revoked: only the same account's cache may stand in
  }
  return same ? { login: cached.login, stale: true, write: null } : { login: null, stale: false, write: null }
}

/**
 * A key that changes when the person logs in, out or switches account. gh uses `GH_TOKEN` or
 * `GITHUB_TOKEN` before its hosts file, so a token in the environment is part of the key (as
 * a hash, never the token itself). `hosts`: the hosts file's { mtimeMs, size }, or null.
 */
export function accountKey({ hosts, envToken }) {
  const token = envToken ? `token:${createHash('sha256').update(envToken).digest('hex').slice(0, 16)}` : null
  const file = hosts ? `hosts:${hosts.mtimeMs}:${hosts.size}` : null
  return token || file ? [token, file].filter(Boolean).join('|') : null
}

function ghAccountKey() {
  const dir = process.env.GH_CONFIG_DIR || path.join(process.env.XDG_CONFIG_HOME || path.join(process.env.HOME || '', '.config'), 'gh')
  let hosts = null
  try {
    hosts = statSync(path.join(dir, 'hosts.yml'))
  } catch {
    // no hosts file: logged out, unless a token is in the environment
  }
  return accountKey({ hosts, envToken: process.env.GH_TOKEN || process.env.GITHUB_TOKEN })
}

function githubLogin(main) {
  const file = path.join(stateDir(main), 'identity.json')
  let cached = null
  try {
    cached = JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    // no cache yet
  }
  const result = resolveLogin({
    cached,
    account: ghAccountKey(),
    now: Date.now(),
    fetch: () => execFileSync('gh', ['api', 'user', '--jq', '.login'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 4000 }).trim(),
  })
  if (result.write)
    try {
      mkdirSync(stateDir(main), { recursive: true })
      writeFileSync(file, JSON.stringify(result.write) + '\n')
    } catch {
      // a read-only checkout: the login is still right, only uncached
    }
  return { login: result.login, stale: result.stale }
}

function identity(co) {
  let listed = []
  try {
    listed = maintainers(readFileSync(path.join(co.top, 'docs/agents/project.md'), 'utf8'))
  } catch {
    // no project file
  }
  return identityLine({ ...githubLogin(co.main), gitName: git(['config', 'user.name'], co.top), listed })
}

// SessionStart: tell the session where it is, who it works for and who coordinates, in as few
// lines as possible (plain stdout becomes context for the session, every session).
function hookSessionStart() {
  const input = readStdinJson()
  const co = checkout(input.cwd || process.cwd())
  if (!co) return
  const state = readState(co.main)
  const lines = [
    co.inWorktree
      ? `Session: worktree ${path.relative(co.main, co.top).replace(/\\/g, '/')}, branch ${co.branch}.`
      : `Session: main checkout, branch ${co.branch}. Changes go in a worktree (/new-branch), not here.`,
    identity(co),
  ]
  if (state && state.sessionId === input.session_id) {
    lines.push(`You are the orchestrator (since ${state.since}): you never develop. Re-read .claude/skills/orchestrate/SKILL.md and .claude/orchestrator/ledger.md before acting.`)
  } else if (state) {
    lines.push(
      `Orchestrator active: ${state.name} (since ${state.since}). You are a worker: its briefs arrive as cross-session messages; follow .claude/skills/orchestrate/worker.md. Confirm with ListAgents that it is live.`,
    )
    if (!co.inWorktree) lines.push('The main checkout belongs to the orchestrator: change no files or branches here.')
  }
  console.log(lines.join('\n'))
}

// Commands that change history, branches or dependencies: worker work. Only commands the shell
// would run count (guards.mjs reads the line as the shell does): the same words inside a quoted
// argument, an issue body or a heredoc (`grep "git push"`, `gh issue create --body "…"`) are data.
const GIT_BLOCKED = new Set(['commit', 'push', 'rebase', 'cherry-pick', 'merge', 'am', 'apply', 'revert', 'stash', 'reset', 'restore', 'checkout', 'clean'])
const INSTALLERS = {
  npm: new Set(['install', 'i', 'ci', 'add', 'uninstall', 'un', 'remove', 'rm', 'update', 'up']),
  pnpm: new Set(['install', 'i', 'add', 'remove', 'rm', 'uninstall', 'un', 'update', 'up']),
  yarn: new Set(['install', 'add', 'remove', 'up', 'upgrade']),
}
// Package-manager options that take the next word (`pnpm --filter web add x`, `npm -w web i`).
// pnpm's `-w` is a flag (--workspace-root); npm's takes a workspace name.
const PM_VALUE_OPTIONS = {
  npm: new Set(['--prefix', '--workspace', '-w', '-C']),
  pnpm: new Set(['--filter', '-F', '--dir', '-C']),
  yarn: new Set(['--cwd', '--modules-folder']),
}
// Subcommands and programs that run their arguments as a command: as words (`npx`, `corepack`,
// `pnpm exec`), or joined into a shell string, which is what `watch` and `ssh` run.
const PM_RUNS = new Set(['exec', 'dlx', 'x'])
const WORD_RUNNERS = new Set(['npx', 'corepack'])
const STRING_RUNNERS = new Set(['watch', 'ssh'])
const SHELLS = /^(?:(?:ba|z|da|k|a)?sh|pwsh|powershell)$/
const MAX_INDIRECTION = 3 // how deep runners, nested shells, `submodule foreach` and aliases are followed

// What the guard can't parse (a shell reading stdin: `bash <<'EOF' … EOF`, `… | sh`; nesting past
// MAX_INDIRECTION) is matched as text, as this guard did before it parsed commands: it fails closed.
const GIT_TEXT = /\bgit(?:\s+(?:-[Cc]\s+\S+|--[\w-]+(?:=\S+)?))*\s+(commit|push|rebase|cherry-pick|merge|am|apply|revert|stash|reset|restore|checkout|clean)(?![\w-])/
const INSTALL_TEXT = /\b(npm|pnpm|yarn)\s+(install|i|ci|add|uninstall|un|remove|rm|update|up|upgrade)(?![\w-])/

/** The label of what `text` names as a worker-only command, matched as text, or null. */
function textMatch(text) {
  const git = GIT_TEXT.exec(text)
  if (git) return `git ${git[1]}`
  const pm = INSTALL_TEXT.exec(text)
  if (pm) return `${pm[1]} ${pm[2]}`
  if (/\bsupabase\s+migration\s+new\b/.test(text)) return 'supabase migration new'
  if (/\bsed\s+(?:[^|;&\n]*\s)?-(?:[^-\s]*i|-i)/.test(text)) return 'sed -i'
  return null
}

/**
 * The first worker-only command a command line runs, as a short label (`git push`), or null.
 * @param {{ shell?: import('./guards.mjs').ShellName, depth?: number }} [options]
 *   `shell` reads `command`; `depth` counts the runners, shells and aliases already followed
 */
export function blockedCommand(command, { shell = 'bash', depth = 0 } = {}) {
  if (!guards) return 'any command (guards.mjs is missing, so the orchestrator guard cannot read it)'
  if (depth > MAX_INDIRECTION) return textMatch(command)
  for (const { program, args } of guards.programCommands(command, { shell })) {
    const label = blockedProgram(program, args, { shell, depth, line: command })
    if (label) return label
  }
  return null
}

/**
 * The label for a command given as its words, already unquoted (a runner's arguments): its
 * wrappers and `VAR=` prefixes are skipped, and a shell's `-c` script is read as a script.
 */
function blockedWords(words, { shell, depth }) {
  if (depth > MAX_INDIRECTION) return textMatch(words.join(' '))
  const { program, args } = guards.unwrap(words.map((text) => ({ text, bare: true })))
  if (!program) return null
  const script = guards.scriptOf(program, args)
  if (script) return blockedCommand(script.script, { shell: script.shell, depth: depth + 1 })
  return blockedProgram(guards.programName(program), args, { shell, depth, line: words.join(' ') })
}

/** The first word that is not an option or an option's value: a package manager's subcommand. */
function subcommandIndex(program, args) {
  for (let i = 0; i < args.length; i++) {
    if (PM_VALUE_OPTIONS[program].has(args[i])) i++
    else if (!args[i].startsWith('-')) return i
  }
  return -1
}

/** The label of one worker-only command (program and arguments), or null. */
function blockedProgram(program, args, { shell, depth, line }) {
  const again = (words) => blockedWords(words, { shell, depth: depth + 1 })
  if (program === 'git') {
    const { sub, args: rest, config } = guards.parseGit(args)
    if (GIT_BLOCKED.has(sub)) return `git ${sub}`
    if (sub === 'switch' && rest.some((a) => /^--(?:force-)?create(?:=|$)|^--track(?:=|$)/.test(a) || /^-[a-zA-Z]*[cCt]/.test(a))) return 'git switch -c'
    if (sub === 'submodule' && rest.includes('foreach')) return again(rest.slice(rest.indexOf('foreach') + 1).filter((a) => !/^(?:--recursive|-q|--quiet)$/.test(a)))
    // `git -c alias.ci=commit ci`: the alias's expansion is what runs (`!…` is a shell command).
    const alias = config.map((c) => /^alias\.([^=]+)=(.*)$/is.exec(c)).find((m) => m && m[1].toLowerCase() === sub.toLowerCase())
    if (alias) return alias[2].startsWith('!') ? blockedCommand(alias[2].slice(1), { depth: depth + 1 }) : again(['git', ...guards.aliasWords(alias[2]), ...rest])
    return null
  }
  if (Object.hasOwn(INSTALLERS, program)) {
    const i = subcommandIndex(program, args)
    if (i === -1) return program === 'yarn' && !args.some((a) => /^(?:-v|--version|-h|--help)$/.test(a)) ? 'yarn install' : null // bare `yarn` installs
    if (INSTALLERS[program].has(args[i])) return `${program} ${args[i]}`
    if (PM_RUNS.has(args[i])) return again(args.slice(i + 1).filter((a) => a !== '--'))
    if (program === 'yarn' && args[i] === 'workspace') return again(['yarn', ...args.slice(i + 2)]) // yarn workspace <name> <command>
    return null
  }
  if (program === 'supabase' && args[0] === 'migration' && args[1] === 'new') return 'supabase migration new'
  if (program === 'sed' && args.some((a) => /^-[^-]*i/.test(a) || /^--i/.test(a))) return 'sed -i' // --i… abbreviates --in-place
  if (program === 'find') {
    const exec = args.findIndex((a) => /^-(?:exec|execdir|ok|okdir)$/.test(a))
    if (exec === -1) return null
    const end = args.findIndex((a, j) => j > exec && /^(?:\\?;|\+)$/.test(a))
    return again(args.slice(exec + 1, end === -1 ? undefined : end).filter((a) => a !== '{}'))
  }
  if (WORD_RUNNERS.has(program)) {
    const first = args.findIndex((a) => !a.startsWith('-'))
    return first === -1 ? null : again(args.slice(first))
  }
  if (STRING_RUNNERS.has(program)) {
    // Which words are options or the host isn't parsed: every suffix is read as the script.
    for (let i = 0; i < args.length; i++) {
      const label = blockedCommand(args.slice(i).join(' '), { shell: 'bash', depth: depth + 1 })
      if (label) return label
    }
    return null
  }
  if (SHELLS.test(program)) {
    // A shell whose `-c` script reaches this point lies past the parser's nesting limit.
    const script = guards.scriptOf(program, args)
    if (script) return textMatch(script.script)
    // No `-c` and no script file: the shell runs what comes on stdin.
    if (args.every((a) => a.startsWith('-'))) return textMatch(line)
  }
  return null
}

function deny(reason) {
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }))
}

// PreToolUse: active only in the session recorded as orchestrator (and its
// subagents). A seatbelt for the rule, not a sandbox: shell redirections are
// not parsed.
function hookGuard() {
  const input = readStdinJson()
  const cwd = input.cwd || process.cwd()
  const co = checkout(cwd)
  if (!co) return
  const state = readState(co.main)
  if (!state || state.sessionId !== input.session_id) return

  const tool = input.tool_name
  const ti = input.tool_input || {}

  if (tool === 'Edit' || tool === 'Write' || tool === 'NotebookEdit') {
    const target = ti.file_path || ti.notebook_path
    if (!target) return
    const abs = path.resolve(cwd, target)
    if (within(abs, stateDir(co.main)) || !within(abs, co.main)) return
    deny(
      `Orchestrator guard: this session is the orchestrator and does not edit repository files (${path.relative(co.main, abs).replace(/\\/g, '/')}). ` +
        'Put the change in a brief for a worker session (/orchestrate → Dispatch). Writable here: .claude/orchestrator/ and paths outside the repo (scratchpad, memory). ' +
        'If the owner wants you to stop orchestrating: /orchestrate stop.',
    )
    return
  }

  if (tool === 'Bash' || tool === 'PowerShell') {
    let label
    try {
      label = blockedCommand(String(ti.command || ''), { shell: tool === 'PowerShell' ? 'powershell' : 'bash' })
    } catch (error) {
      label = `any command (the guard failed to read it: ${error instanceof Error ? error.message : String(error)})` // a crashed hook would not block
    }
    if (!label) return
    deny(
      `Orchestrator guard: the orchestrator does not run \`${label}\` — commits, branch changes, installs and file edits belong to worker sessions in their worktrees. ` +
        'Delegate it in a brief (/orchestrate → Dispatch). Merges go through gh (/ship, /release); worktrees through node .claude/scripts/worktree.mjs.',
    )
  }
}

// Only when this file is the script node runs: a test imports blockedCommand. Inline, not
// shared.mjs's isMain: settings.json checks each hook script alone, so it imports no more files.
const isMain = (() => {
  try {
    return import.meta.url === pathToFileURL(realpathSync(path.resolve(process.argv[1] ?? ''))).href // real paths: a symlinked checkout
  } catch {
    return false // argv[1] is not a file (`node -e`, a stray argument)
  }
})()
if (isMain) {
  const [command, ...args] = process.argv.slice(2)
  if (command === 'claim') cmdClaim(args)
  else if (command === 'release') cmdRelease()
  else if (command === 'status') cmdStatus()
  else if (command === 'hook' && args[0] === 'session-start') hookSessionStart()
  else if (command === 'hook' && args[0] === 'guard') hookGuard()
  else fail('commands: claim <session-id> <name> [--force] · release · status · hook session-start · hook guard')
}
