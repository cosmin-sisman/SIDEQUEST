#!/usr/bin/env node
// PreToolUse guards for every session (workers, orchestrator, their subagents). Three of them:
//   1. the git hooks can't be skipped: .githooks/ runs the secret scan and, before a push,
//      `pnpm check`, so an agent may not pass `--no-verify` to commit, merge, pull or push, run git
//      with a PATH of its own, or change the config that keeps the hooks running (core.hooksPath,
//      an alias);
//   2. a shared local database is not reset by accident: `db:reset` / `supabase db reset` needs
//      DB_RESET_OK=1 in front, and `supabase migration up --include-all` is refused;
//   3. heavy commands (builds, dev servers, `npm ci`, headless browsers, Docker builds) don't
//      start below GUARD_MIN_FREE_MB of free RAM (default 1500; override per command).
// A seatbelt against an agent's accident, not a sandbox: it reads the command text roughly as
// the shell that runs it would (bash or PowerShell, from the hook input's tool_name) and runs
// nothing.
//
//   node .claude/scripts/guards.mjs pre-tool-use   (the hook input as JSON on stdin)
// Imported (a test, orchestrator.mjs) it runs nothing.
import { readFileSync, realpathSync } from 'node:fs'
import { freemem } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const DEFAULT_MIN_FREE_MB = 1500

function readStdinJson() {
  try {
    const raw = readFileSync(0, 'utf8')
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function deny(reason) {
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }))
}

// Heavy commands: a build, a dev server, a headless browser, a full install.
const HEAVY = [
  /\bnpm\s+run\s+build\b/,
  /\bvite\s+build\b/,
  /\bnpm\s+(?:run\s+)?dev\b/,
  /\bnpx\s+vite\b(?!\s+build)/,
  /\bnpm\s+ci\b/,
  /--headless\b/,
  // A Playwright run starts a browser and often a dev server.
  /\bnpm\s+run\s+test:e2e\b/,
  /\bplaywright\s+test\b/,
  // A local stack or a Docker build.
  /\bnpm\s+run\s+stack:up\b/,
  /\bsupabase\s+start\b/,
  /\bdocker\s+compose\s+up\b[^\n]*--build\b/,
]

// The shared local DB: a reset wipes every worktree's unmerged migrations.
const DB_RESET = /\b(?:npm\s+run\s+db:reset|supabase\s+db\s+reset)\b/
const RESET_ACK = /\bDB_RESET_OK=1\b/
const INCLUDE_ALL = /\bsupabase\s+migration\s+up\b[^\n]*--include-all\b/
const MIN_FREE_OVERRIDE = /\bGUARD_MIN_FREE_MB=(\d+)\b/

// ---------------------------------------------------------------------------------------------
// Reading a command line: its simple commands and their words.

/** @typedef {{ text: string, bare: boolean }} Word  `bare`: it starts unquoted, so `NAME=…` is an assignment */

const MAX_DEPTH = 3 // how deep `bash -c`, `$(…)` and backticks are followed
// In bash, after a backslash outside quotes these stand for themselves; before anything else (a
// Windows path in Git Bash) the backslash is kept.
const ESCAPABLE = /[\s'"`$\\;&|()<>#]/

/**
 * How each shell reads a command line. The hook input's `tool_name` says which shell runs the
 * command, and a nested script's program which one runs that (`bash -c`, `pwsh -Command`,
 * `cmd /c`). `escape`: the character that makes the next one stand for itself, when that one
 * matches `outside` (outside quotes) or `inQuotes` (inside double quotes; cmd escapes nothing
 * there). In PowerShell and cmd a backslash is a plain character (`.\`, `C:\a\`), so it never
 * hides a quote or a `)`. `singleQuotes`, `comments` (`#`), `heredocs` (`<<`) and `backticks`
 * (`…` runs a command): whether the shell has them.
 * @typedef {'bash' | 'powershell' | 'cmd'} ShellName
 */
const ANY = /[\s\S]/
const SHELLS = {
  bash: { escape: '\\', outside: ESCAPABLE, inQuotes: /["\\`$]/, singleQuotes: true, comments: true, heredocs: true, backticks: true },
  powershell: { escape: '`', outside: ANY, inQuotes: ANY, singleQuotes: true, comments: true, heredocs: false, backticks: false },
  cmd: { escape: '^', outside: ANY, inQuotes: null, singleQuotes: false, comments: false, heredocs: false, backticks: false },
}

/** The index of the next `ch` from `from`, or the end of `s`. */
function until(s, from, ch) {
  const at = s.indexOf(ch, from)
  return at === -1 ? s.length : at
}

/**
 * The index of the `)` closing the `(` at `open`, past quoted text, the shell's escapes and
 * heredoc bodies; the end when there is none. A body is data: one apostrophe in it
 * (`fix: don't …`) must not open a quote that hides the rest of the command line.
 * @param {ShellName} shell
 */
function closingParen(s, open, shell) {
  const rules = SHELLS[shell]
  let depth = 0
  let heredocs = []
  for (let j = open; j < s.length; j++) {
    const c = s[j]
    if (c === rules.escape) j++
    else if (c === "'" && rules.singleQuotes) j = until(s, j + 1, "'")
    else if (c === '"') j = doubleQuoted(s, j + 1, shell, () => {}, () => {})
    else if (c === '<' && s[j + 1] === '<' && rules.heredocs) {
      if (s[j + 2] === '<') j += 2 // a here-string
      else {
        const heredoc = heredocAt(s, j)
        heredocs.push(heredoc)
        j = heredoc.end - 1
      }
    } else if (c === '\n' && heredocs.length) {
      j = pastHeredocs(s, j + 1, heredocs, { closing: true }) - 1
      heredocs = []
    } else if (c === '(') depth++
    else if (c === ')' && --depth === 0) return j
  }
  return s.length
}

/**
 * Reads a double-quoted string from `from` (after its quote) and returns the index of its
 * closing quote. An escaped quote (`\"` in bash, `` `" `` in PowerShell; cmd has none) is not its
 * end; `$(…)` in it is a command, handed to `substitute`. PowerShell's doubled quote (`""`) reads
 * as two strings side by side: the same word.
 * @param {ShellName} shell
 */
function doubleQuoted(s, from, shell, add, substitute) {
  const { escape, inQuotes } = SHELLS[shell]
  let text = ''
  let j = from
  for (; j < s.length && s[j] !== '"'; j++) {
    if (inQuotes && s[j] === escape && inQuotes.test(s[j + 1] ?? '')) text += s[++j]
    else if (s[j] === '$' && s[j + 1] === '(') {
      const end = closingParen(s, j + 1, shell)
      substitute(s.slice(j + 2, end))
      text += s.slice(j, end + 1)
      j = end
    } else text += s[j]
  }
  add(text)
  return j
}

/**
 * Past the bodies of the heredocs started on the line that ended at `from`: the index after the
 * last terminator line (`<<-` lets it start with tabs). `onBody(heredoc, body)` sees each body.
 * In `$(…)` (`closing`), a terminator directly followed by `)` ends a body too (bash takes
 * `EOF)`), and the index of that `)` comes back, so that it closes the substitution.
 * @param {{ closing?: boolean, onBody?: (heredoc: object, body: string) => void }} [options]
 */
function pastHeredocs(s, from, heredocs, { closing = false, onBody = () => {} } = {}) {
  let pos = from
  for (const heredoc of heredocs) {
    const start = pos
    for (;;) {
      if (pos >= s.length) {
        onBody(heredoc, s.slice(start))
        return s.length
      }
      const end = until(s, pos, '\n')
      const raw = s.slice(pos, end).replace(/\r$/, '')
      const line = heredoc.tabs ? raw.replace(/^\t+/, '') : raw
      if (line === heredoc.delimiter) {
        onBody(heredoc, s.slice(start, pos))
        pos = Math.min(end + 1, s.length)
        break
      }
      if (closing && line.startsWith(heredoc.delimiter) && line[heredoc.delimiter.length] === ')') {
        onBody(heredoc, s.slice(start, pos))
        return pos + raw.length - line.length + heredoc.delimiter.length
      }
      pos = end + 1
    }
  }
  return pos
}

/**
 * A heredoc operator at `i` (`<<WORD`, `<<-'WORD'`, `<<"WORD"`): its delimiter, whether any of
 * it is quoted (then the body is plain data; otherwise bash expands `$(…)` and backticks in it)
 * and the index after it.
 */
function heredocAt(s, i) {
  let j = i + 2
  const tabs = s[j] === '-'
  if (tabs) j++
  while (s[j] === ' ' || s[j] === '\t') j++
  let delimiter = ''
  let quoted = false
  for (; j < s.length && !/[\s;&|()<>]/.test(s[j]); j++) {
    const c = s[j]
    if (c === "'" || c === '"') {
      const close = until(s, j + 1, c)
      delimiter += s.slice(j + 1, close)
      quoted = true
      j = close
    } else if (c === '\\') {
      quoted = true
      delimiter += s[++j] ?? ''
    } else delimiter += c
  }
  return { delimiter, tabs, quoted, end: j }
}

/** The commands in an unquoted heredoc's body: its `$(…)` and backticks, which bash runs. */
function bodySubstitutions(body, substitute) {
  for (let k = 0; k < body.length; k++) {
    if (body[k] === '\\') k++ // `\$` and `` \` `` stand for themselves
    else if (body[k] === '$' && body[k + 1] === '(') {
      const end = closingParen(body, k + 1, 'bash')
      substitute(body.slice(k + 2, end))
      k = end
    } else if (body[k] === '`') {
      const end = until(body, k + 1, '`')
      substitute(body.slice(k + 1, end))
      k = end
    }
  }
}

/**
 * Splits a command line into simple commands as `shell` reads it: quotes keep a word together
 * and are dropped; `;` `&&` `||` `|` `&`, newlines and parentheses end a command (`>&`, `&>`
 * are redirections); `#` at a word's start comments out the rest of the line; heredoc and
 * here-string bodies are data (except the `$(…)` and backticks of a heredoc whose delimiter is
 * unquoted); `$(…)` and backticks hold commands of their own, which are read too, past the
 * heredocs in them. Where it can't tell, it takes the reading that finds more commands: a misread
 * costs a false refusal at worst, which the refusal text explains.
 * @param {ShellName} [shell]
 * @returns {Word[][]}
 */
export function simpleCommands(line, depth = 0, shell = 'bash') {
  const { commands, inner } = readCommands(line, depth, shell)
  return [...commands, ...inner]
}

/**
 * simpleCommands, with the line's own commands (`commands`) apart from those of its `$(…)` and
 * backticks (`inner`). The text of a substitution stays in the word that holds it too.
 * @param {ShellName} shell
 * @returns {{ commands: Word[][], inner: Word[][] }}
 */
function readCommands(line, depth, shell) {
  const rules = SHELLS[shell]
  const s = String(line)
  const commands = [[]]
  const inner = []
  let heredocs = []
  let word = null
  let dataWord = false // the next word is input (after `<<<`), not an argument
  const add = (text, quoted = false) => {
    word ??= { text: '', bare: !quoted }
    word.text += text
  }
  const endWord = () => {
    if (word && dataWord) dataWord = false
    else if (word) commands[commands.length - 1].push(word)
    word = null
  }
  const endCommand = () => {
    endWord()
    dataWord = false
    if (commands[commands.length - 1].length) commands.push([])
  }
  const substitute = (body) => {
    if (depth < MAX_DEPTH) inner.push(...simpleCommands(body, depth + 1, shell))
  }

  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    const next = s[i + 1]
    if (ch === "'" && rules.singleQuotes) {
      const end = until(s, i + 1, "'")
      add(s.slice(i + 1, end), true)
      i = end
    } else if (ch === '"') i = doubleQuoted(s, i + 1, shell, (text) => add(text, true), substitute)
    else if (ch === '@' && !word && (next === "'" || next === '"') && /^[ \t]*\r?\n/.test(s.slice(i + 2))) {
      // A PowerShell here-string: data up to a line that starts with '@ (or "@).
      const start = until(s, i, '\n') + 1
      const close = s.slice(start).search(new RegExp(`(?:^|\\n)${next}@`))
      const end = close === -1 ? s.length : start + close + (s[start + close] === '\n' ? 1 : 0)
      add(s.slice(start, end).replace(/\r?\n$/, ''), true)
      i = end + 1
    } else if (ch === '$' && next === '(') {
      const end = closingParen(s, i + 1, shell)
      substitute(s.slice(i + 2, end))
      add(s.slice(i, end + 1))
      i = end
    } else if (ch === '`' && rules.backticks) {
      const end = until(s, i + 1, '`') // bash's command substitution
      substitute(s.slice(i + 1, end))
      add(s.slice(i, end + 1))
      i = end
    } else if (ch === rules.escape && next !== undefined && rules.outside.test(next)) {
      // The escaped character stands for itself; before a newline it continues the line.
      if (next === '\r' && s[i + 2] === '\n') i++ // CRLF
      if (s[i + 1] !== '\n') add(s[i + 1])
      i++
    } else if (ch === '<' && next === '<' && rules.heredocs) {
      endWord()
      if (s[i + 2] === '<') {
        i += 2 // a here-string, `<<< word`: the word is input, not an argument
        dataWord = true
      } else {
        const heredoc = heredocAt(s, i)
        heredocs.push(heredoc)
        i = heredoc.end - 1
      }
    } else if (ch === '\n') {
      endCommand()
      const onBody = (heredoc, body) => heredoc.quoted || bodySubstitutions(body, substitute)
      if (heredocs.length) i = pastHeredocs(s, i + 1, heredocs, { onBody }) - 1
      heredocs = []
    } else if (ch === '&' && ((word && /[<>]$/.test(word.text)) || next === '>')) add(ch)
    else if (/[;&|()]/.test(ch) || (!word && /[{}]/.test(ch))) endCommand()
    else if (ch === '#' && !word && rules.comments) i = until(s, i, '\n') - 1
    else if (/\s/.test(ch)) endWord()
    else add(ch)
  }
  endCommand()
  return { commands: commands.filter((c) => c.length), inner }
}

// Programs that run the command after them. Their options are skipped, with the next word for
// those listed in `values`, then `operands` words (timeout's duration).
const WRAPPERS = new Map([
  ['timeout', { values: ['-s', '--signal', '-k', '--kill-after'], operands: 1 }],
  ['sudo', { values: ['-u', '-g', '-C', '-D', '-h', '-p', '-r', '-t', '-U', '-T'] }],
  ['env', { values: ['-u', '--unset', '-C', '--chdir', '-S', '--split-string'] }],
  ['command', {}],
  ['nohup', {}],
  ['exec', { values: ['-a'] }],
  ['time', {}],
  ['nice', { values: ['-n'] }],
  ['xargs', { values: ['-a', '-d', '-E', '-I', '-L', '-n', '-P', '-s'] }],
])
const ASSIGNMENT = /^[A-Za-z_][A-Za-z0-9_]*=/
// Reserved words that stand before a command (`if git …`, `then git …`, `! git …`,
// `do git …`): the command is the word after them. simpleCommands already ends a command at
// `{ } ( ) ;;`; they are listed for a reader who looks for them here.
const PREFIX_KEYWORDS = new Set(['if', 'then', 'else', 'elif', 'fi', 'do', 'done', 'while', 'until', 'esac', 'coproc', '!', '{', '}', '(', ')', ';;'])
// Reserved words that open a header, not a command: `for x in a b`, `select x in …`,
// `case $x in pattern`. Their simple command (up to the `;`, newline or `)` that ends it) runs nothing.
const HEADER_KEYWORDS = new Set(['for', 'select', 'case'])

/** `NAME=value` → `{ name, value }`. */
function toAssignment(text) {
  const eq = text.indexOf('=')
  return { name: text.slice(0, eq), value: text.slice(eq + 1) }
}

/** A program's name without its directory and `.exe`, in lower case: `C:\Git\cmd\git.exe` → `git`. */
export const programName = (word) => word.split(/[\\/]/).pop().replace(/\.exe$/i, '').toLowerCase()

/** The index of the word after a wrapper's options and operands. */
function pastWrapper(words, i, { values = [], operands = 0 }) {
  for (; i < words.length && words[i].text.startsWith('-'); i++) {
    if (words[i].text === '--') return Math.min(i + 1 + operands, words.length)
    if (values.includes(words[i].text)) i++
  }
  return Math.min(i + operands, words.length)
}

/**
 * A simple command past its reserved words (`if`, `then`, `!`, …), its `NAME=value` prefixes and
 * its wrappers (`timeout 30`, `env X=1`, `sudo -u x`): what it sets for the program, the program
 * and its arguments. A `for` / `select` / `case` header has no program.
 * @param {Word[]} words
 * @returns {{ assignments: { name: string, value: string }[], program: string, args: string[] }}
 */
export function unwrap(words) {
  const assignments = []
  let i = 0
  while (i < words.length) {
    const w = words[i]
    if (w.bare && ASSIGNMENT.test(w.text)) {
      assignments.push(toAssignment(w.text))
      i++
    } else if (w.bare && PREFIX_KEYWORDS.has(w.text)) i++
    else if (w.bare && HEADER_KEYWORDS.has(w.text)) return { assignments, program: '', args: [] }
    else if (WRAPPERS.has(programName(w.text))) i = pastWrapper(words, i + 1, WRAPPERS.get(programName(w.text)))
    else break
  }
  return { assignments, program: words[i]?.text ?? '', args: words.slice(i + 1).map((w) => w.text) }
}

/**
 * What a simple command sets for the commands after it in the same input: `export NAME=…`
 * (`declare -x`, `typeset -x`), a lone `NAME=…` (exported when NAME already is, or under
 * `set -a`), PowerShell's `$env:NAME = …`, cmd's `set NAME=…` (or `set "NAME=…"`: the rest of
 * the command is the value). PowerShell's other ways (`Set-Item Env:…`, `[Environment]::…`)
 * are left to textOverridesHooks.
 * @param {ShellName} shell
 */
function exportsOf({ assignments, program, args }, shell) {
  if (!program) return assignments
  const name = programName(program)
  if (name === 'export' || (['declare', 'typeset'].includes(name) && args.some((a) => /^-[a-z]*x/i.test(a)))) return args.filter((a) => ASSIGNMENT.test(a)).map(toAssignment)
  if (shell === 'cmd' && name === 'set') return ASSIGNMENT.test(args[0] ?? '') ? [toAssignment(args.join(' '))] : []
  const ps = /^\$env:([A-Za-z_][A-Za-z0-9_]*)(?:=([\s\S]*))?$/i.exec(program)
  if (!ps) return []
  return [{ name: ps[1], value: ps[2] ?? (/^\+?=$/.test(args[0] ?? '') ? args.slice(1).join(' ') : '') }]
}

/**
 * The script a shell runs from its arguments, and which shell reads it: `bash -c '…'` and
 * `eval …` (bash), `pwsh -Command …` and `iex …` (PowerShell), `cmd /c …` (cmd); or null.
 * @returns {{ shell: ShellName, script: string } | null}
 */
export function scriptOf(program, args) {
  const name = programName(program)
  const after = (i, joined) => (i === -1 ? null : joined ? args.slice(i + 1).join(' ') : (args[i + 1] ?? null))
  const run = (shell, script) => (script === null ? null : { shell, script })
  if (name === 'eval') return run('bash', args.join(' '))
  if (['iex', 'invoke-expression'].includes(name)) return run('powershell', args.join(' '))
  if (/^(?:ba|z|da|k|a)?sh$/.test(name)) return run('bash', after(args.findIndex((a) => /^-[a-z]*c[a-z]*$/i.test(a)), false))
  if (name === 'powershell' || name === 'pwsh') return run('powershell', after(args.findIndex((a) => a.length > 1 && '-command'.startsWith(a.toLowerCase())), true))
  if (name === 'cmd') return run('cmd', after(args.findIndex((a) => /^\/[ck]$/i.test(a)), true))
  return null
}

// git's own options that take the next word as their value (git -C <dir> commit …).
const GIT_VALUE_OPTIONS = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--super-prefix', '--config-env', '--attr-source'])

/**
 * git's arguments → its `-c key=value` overrides, its `--config-env key=VAR` ones (the value is
 * in an environment variable), its subcommand and the words after it.
 */
export function parseGit(words) {
  const config = []
  const configEnv = []
  let i = 0
  for (; i < words.length; i++) {
    const w = words[i]
    if (w === '-c') config.push(words[i + 1] ?? '')
    else if (w === '--config-env') configEnv.push(words[i + 1] ?? '')
    else if (w.startsWith('--config-env=')) configEnv.push(w.slice('--config-env='.length))
    if (GIT_VALUE_OPTIONS.has(w)) i++
    else if (!w.startsWith('-')) break
  }
  return { config, configEnv, sub: words[i] ?? '', args: words.slice(i + 1) }
}

/**
 * The words of a line's own statements that are neither a git command nor a script another
 * shell runs (whose statements are read on their own), a statement per line.
 * @param {Word[][]} commands
 */
function statementsText(commands) {
  const others = commands.filter((words) => {
    const { program, args } = unwrap(words)
    return programName(program) !== 'git' && !scriptOf(program, args)
  })
  return others.map((words) => words.map((w) => w.text).join(' ')).join('\n')
}

/**
 * Every git command in a command line, also inside `bash -c '…'` and `$(…)`: the names its
 * prefix sets (`env`), every variable set for it (`vars`: its prefix, and what `export` and the
 * like set anywhere in the input, `inherited` from an outer shell), its `-c` / `--config-env`
 * overrides, its subcommand and the words after it. `outerText`: the statements of the
 * PowerShell and cmd scripts it runs in, apart from git commands' own words (textOverridesHooks
 * reads them). Arguments of other programs are never read as commands (`echo git commit -n`).
 * An export reaches a later git command in fact; that it reaches an earlier one too costs a
 * false refusal at most (`$(…)` is read out of order anyway).
 * @param {{ shell?: ShellName, depth?: number, inherited?: { name: string, value: string }[], outerText?: string }} [options]
 *   `shell` reads `line`; the others come from the script that runs it
 * @returns {{ env: string[], vars: { name: string, value: string }[], outerText: string, config: string[], configEnv: string[], sub: string, args: string[] }[]}
 */
export function gitCommands(line, { shell = 'bash', depth = 0, inherited = [], outerText = '' } = {}) {
  const read = readCommands(line, 0, shell)
  const commands = [...read.commands, ...read.inner].map(unwrap)
  const exported = [...inherited, ...commands.flatMap((c) => exportsOf(c, shell))]
  const text = shell === 'bash' ? outerText : `${outerText}\n${statementsText(read.commands)}`
  const found = []
  for (const { assignments, program, args } of commands) {
    const vars = [...exported, ...assignments]
    const nested = depth < MAX_DEPTH ? scriptOf(program, args) : null
    if (nested) found.push(...gitCommands(nested.script, { shell: nested.shell, depth: depth + 1, inherited: vars, outerText: text }))
    else if (programName(program) === 'git') found.push({ env: assignments.map((a) => a.name), vars, outerText: text, ...parseGit(args) })
  }
  return found
}

/**
 * Every command a command line runs, also inside `bash -c '…'`, `eval`, `pwsh -Command …` and
 * `$(…)`: its program's name (lowercase, no path or .exe) and its arguments. Arguments, quoted
 * strings and heredoc bodies are never read as commands (`grep "git push"` is grep).
 * @param {{ shell?: ShellName, depth?: number }} [options]
 * @returns {{ program: string, args: string[] }[]}
 */
export function programCommands(line, { shell = 'bash', depth = 0 } = {}) {
  const found = []
  for (const { program, args } of simpleCommands(line, 0, shell).map(unwrap)) {
    const nested = depth < MAX_DEPTH ? scriptOf(program, args) : null
    if (nested) found.push(...programCommands(nested.script, { shell: nested.shell, depth: depth + 1 }))
    else if (program) found.push({ program: programName(program), args })
  }
  return found
}

// ---------------------------------------------------------------------------------------------
// The git hooks: no `--no-verify` on commit, merge, pull or push, no PATH of the agent's own
// for them, no config that moves the hooks or aliases a bypass.

const HOOKED = ['commit', 'merge', 'pull', 'push'] // the subcommands that run the hooks in .githooks/

// Each subcommand's options that take the next word as their value, so a value is never read
// as a flag; `short`: such one-letter options (the rest of the word, or the next one), `stuck`:
// those that take only the rest of the word; `noVerify`: the one-letter --no-verify, if any.
const COMMIT_OPTIONS = {
  values: new Set(['--message', '--file', '--reuse-message', '--reedit-message', '--template', '--author', '--date', '--cleanup', '--fixup', '--squash', '--trailer', '--pathspec-from-file']),
  short: 'mFcCt', // -m <msg>, -F <file>, -c/-C <commit>, -t <template>
  stuck: 'Su', // -S<keyid>, -u<mode> (`-uno`)
  noVerify: 'n',
}
// For merge and pull, `-n` is --no-stat: only the long --no-verify skips the hooks.
const MERGE_OPTIONS = {
  values: new Set(['--message', '--file', '--strategy', '--strategy-option', '--into-name', '--cleanup', '--depth', '--deepen', '--shallow-since', '--shallow-exclude', '--upload-pack', '--server-option', '--negotiation-tip', '--jobs']),
  short: 'mFsXoj', // -m <msg>, -F <file>, -s <strategy>, -X <option>, -o <server option>, -j <jobs>
  stuck: 'S',
  noVerify: '',
}
// For push, `-n` is --dry-run: only the long --no-verify skips pre-push (`pnpm check`, the only
// net without CI). `-o <option>` takes the next word.
const PUSH_OPTIONS = {
  values: new Set(['--repo', '--receive-pack', '--exec', '--push-option']),
  short: 'o',
  stuck: '',
  noVerify: '',
}
/** The option table of a hooked subcommand. */
const optionsFor = (sub) => ({ commit: COMMIT_OPTIONS, push: PUSH_OPTIONS })[sub] ?? MERGE_OPTIONS // merge, pull, am, rebase
const NO_VERIFY = /^--no-veri(?:f|fy)?$/ // git takes unambiguous abbreviations (`--no-ver` is ambiguous)

/** What a short-option cluster such as `-an` or `-am` holds: --no-verify, or whether it takes the next word. */
function readCluster(word, options) {
  for (let i = 1; i < word.length; i++) {
    const c = word[i]
    if (options.noVerify && c === options.noVerify) return 'no-verify'
    if (options.short.includes(c)) return i === word.length - 1 ? 'takes-next' : 'flags'
    if (options.stuck.includes(c)) return 'flags'
  }
  return 'flags'
}

/** True when a subcommand's arguments skip the hooks: `--no-verify` (abbreviated too), or `-n` on commit. */
export function skipsHooks(args, options = COMMIT_OPTIONS) {
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '--') return false
    if (NO_VERIFY.test(a)) return true
    if (options.values.has(a)) i++
    else if (/^-[^-]/.test(a)) {
      const cluster = readCluster(a, options)
      if (cluster === 'no-verify') return true
      if (cluster === 'takes-next') i++
    }
  }
  return false
}

// ---------------------------------------------------------------------------------------------
// Config that keeps the hooks running: core.hooksPath, and aliases (refused only when what one
// expands to skips the hooks), set by `git config`, `-c`, `--config-env` or GIT_CONFIG_*.

const HOOKS_PATH_KEY = /^core\.hookspath$/i // config keys ignore case
const CONFIG_WRITE = /^--(?:unset|unset-all|replace-all|add|edit|rename-section|remove-section)$/
const CONFIG_READ = /^--(?:get|get-all|get-regexp|get-urlmatch|list)$/

// The subcommands whose `--no-verify` an alias may not carry. Only commit's `-n` is --no-verify:
// for merge, pull and rebase it is --no-stat, for push --dry-run, and am's `-n` skips no hook this repo has.
const ALIAS_HOOKED = ['commit', 'merge', 'pull', 'push', 'am', 'rebase']
const NO_VERIFY_TEXT = /--no-veri(?:f|fy)?(?![\w-])/

/** An alias's value split as git splits it (split_cmdline): at whitespace, quotes grouping, a backslash escaping. */
export function aliasWords(value) {
  const s = String(value)
  const words = []
  let word = null
  let quote = ''
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (!quote && /\s/.test(c)) {
      if (word !== null) words.push(word)
      word = null
    } else if (!quote && (c === "'" || c === '"')) {
      quote = c
      word ??= ''
    } else if (c === quote) quote = ''
    else word = (word ?? '') + (c === '\\' && quote !== "'" ? (s[++i] ?? '') : c)
  }
  if (word !== null) words.push(word)
  return words
}

/**
 * True when an alias's value skips the hooks when it runs: commit with `-n`, one of
 * ALIAS_HOOKED with `--no-verify` (abbreviated too), a `-c core.hooksPath=…`, or a shell alias
 * (`!…`) that names core.hooksPath or --no-verify, or whose script the guard would refuse.
 * `log --oneline -n 20` and `status` are fine.
 */
function aliasBypasses(value) {
  const text = String(value).trim()
  if (text.startsWith('!')) {
    const script = text.slice(1)
    return /hookspath/i.test(script) || NO_VERIFY_TEXT.test(script) || hookBypassDenial(script) !== null
  }
  const git = parseGit(aliasWords(text))
  if (git.config.some(overridesHooks) || git.configEnv.some(configEnvOverridesHooks)) return true
  if (!ALIAS_HOOKED.includes(git.sub)) return false
  return skipsHooks(git.args, optionsFor(git.sub))
}

const readsConfig = (args) => ['get', 'list'].includes(args[0]) || args.some((a) => CONFIG_READ.test(a) || a === '-l')

/** True when `git config <args>` writes core.hooksPath (reading it is fine). */
function writesHooksPath(args) {
  const key = args.findIndex((a) => HOOKS_PATH_KEY.test(a))
  if (key === -1 || readsConfig(args)) return false
  if (['set', 'unset'].includes(args[0]) || args.some((a) => CONFIG_WRITE.test(a))) return true
  return key !== args.length - 1 // `git config core.hooksPath` reads it; a word after it is the new value
}

/** True when `git config <args>` removes or renames the `core` section (and core.hooksPath with it). */
function dropsCoreSection(args) {
  const op = args.findIndex((a) => /^(?:--)?(?:remove|rename)-section$/.test(a))
  return op !== -1 && /^core$/i.test(args[op + 1] ?? '')
}

/** True when `git config <args>` (`alias.X …`, `set alias.X …`, `--add alias.X …`) sets an alias that skips the hooks. */
function writesBypassAlias(args) {
  const key = args.findIndex((a) => /^alias\./i.test(a))
  return key !== -1 && !readsConfig(args) && aliasBypasses(args.slice(key + 1).join(' '))
}

/** True when a `-c key=value` override moves the hooks or defines an alias that skips them. */
function overridesHooks(entry) {
  const eq = entry.indexOf('=')
  const key = eq === -1 ? entry : entry.slice(0, eq)
  if (HOOKS_PATH_KEY.test(key)) return true
  return eq !== -1 && /^alias\./i.test(key) && aliasBypasses(entry.slice(eq + 1))
}

/** True when a `--config-env key=VAR` override sets core.hooksPath, or an alias: its value is out of sight. */
function configEnvOverridesHooks(entry) {
  const eq = entry.indexOf('=')
  const key = eq === -1 ? entry : entry.slice(0, eq)
  return HOOKS_PATH_KEY.test(key) || /^alias\./i.test(key)
}

/**
 * True when the variables set for a git command override its config the way `-c` does
 * (GIT_CONFIG_PARAMETERS, GIT_CONFIG_KEY_<n> with GIT_CONFIG_VALUE_<n>) to move the hooks or
 * define an alias that skips them. Only variables set for the command count, never text that
 * merely names them (`rg GIT_CONFIG_PARAMETERS`, a commit message).
 * @param {{ name: string, value: string }[]} vars  later ones win
 */
function envOverridesHooks(vars) {
  const env = new Map(vars.map(({ name, value }) => [name.toUpperCase(), value])) // Windows ignores the case
  const params = env.get('GIT_CONFIG_PARAMETERS')
  if (params !== undefined && (/hookspath/i.test(params) || aliasWords(params).some(overridesHooks))) return true
  for (const [name, key] of env) {
    const n = /^GIT_CONFIG_KEY_(\d+)$/.exec(name)?.[1]
    if (n !== undefined && overridesHooks(`${key}=${env.get(`GIT_CONFIG_VALUE_${n}`) ?? ''}`)) return true
  }
  return false
}

// The names of the env forms of `-c`.
const CONFIG_ENV_NAME = /GIT_CONFIG_(?:PARAMETERS|COUNT|KEY_\d+|VALUE_\d+)/i
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * The text match of the guard's third round, kept for PowerShell and cmd, which set a variable
 * in more ways than the guard reads (`[Environment]::SetEnvironmentVariable(…)`,
 * `Set-Item Env:…`, `New-Item Env:…`, a value kept in `$v`). True when the statements around a
 * git command (`outerText`, never its own words, so a commit message may name these) name a
 * GIT_CONFIG_* variable and, for commit, merge or pull, core.hooksPath or an alias; for another
 * subcommand, an alias of its name (`alias.ci` before `git ci`).
 * @param {{ outerText: string, sub: string }} git
 */
function textOverridesHooks({ outerText, sub }) {
  if (!CONFIG_ENV_NAME.test(outerText)) return false
  if (HOOKED.includes(sub)) return /hookspath|alias\./i.test(outerText)
  return sub !== '' && new RegExp(`alias\\.${escapeRegExp(sub)}(?![\\w-])`, 'i').test(outerText)
}

const NO_VERIFY_REFUSAL =
  'Guard: `--no-verify` (on `git commit` also `-n`) skips the git hooks, and the hooks in .githooks/ are what scans every commit and merge for secrets (.claude/scripts/secret-scan.mjs) and runs `pnpm check` before a push (pre-push, the only net without CI): an agent must not bypass them. Commit, merge, pull or push without it. ' +
  "A false positive takes a `secret-scan: allow` comment on its line; a hook that refuses for another reason needs fixing, not skipping (`node .claude/scripts/secret-scan.mjs --staged` shows why). " +
  'If the flag is only part of a message, pass the message with `git commit -F <file>`.'

const PATH_REFUSAL =
  'Guard: this command sets PATH for `git commit`, `merge`, `pull` or `push`, and the hooks in .githooks/ need node and pnpm from PATH to scan the commit for secrets and run `pnpm check`: an agent must not change what they run. ' +
  'Run git with the session\'s own PATH; if node is missing from it, say so.'

const HOOKS_CONFIG_REFUSAL =
  'Guard: this command changes or overrides the git config that keeps the commit hooks running: `core.hooksPath` (or the whole `core` section), or an alias whose expansion skips them (`commit -n`, `--no-verify`, `-c core.hooksPath=…`). ' +
  'The hooks in .githooks/ scan every commit for secrets, and an agent must not bypass them. Leave it as set once per clone (`git config core.hooksPath .githooks`, `/setup-project`). Reading it is fine: `git config --get core.hooksPath`.'

/**
 * The refusal for a command that would skip, move or reroute the git hooks, or null.
 * @param {ShellName} [shell]  the shell that runs `command`
 */
export function hookBypassDenial(command, shell = 'bash') {
  if (!/git/i.test(command)) return null // most commands: no parsing at all
  for (const git of gitCommands(command, { shell })) {
    if (git.config.some(overridesHooks) || git.configEnv.some(configEnvOverridesHooks) || envOverridesHooks(git.vars) || textOverridesHooks(git)) return HOOKS_CONFIG_REFUSAL
    if (git.sub === 'config' && (writesHooksPath(git.args) || dropsCoreSection(git.args) || writesBypassAlias(git.args))) return HOOKS_CONFIG_REFUSAL
    if (!HOOKED.includes(git.sub)) continue
    if (git.env.some((name) => /^path$/i.test(name))) return PATH_REFUSAL
    if (skipsHooks(git.args, optionsFor(git.sub))) return NO_VERIFY_REFUSAL
  }
  return null
}

// ---------------------------------------------------------------------------------------------

/** The RAM guard: a refusal when a heavy command would start with too little memory free. */
function ramDenial(command) {
  if (!HEAVY.some((re) => re.test(command))) return null
  const override = command.match(MIN_FREE_OVERRIDE)
  const min = override ? Number(override[1]) : DEFAULT_MIN_FREE_MB
  const free = Math.round(freemem() / 1048576)
  if (free >= min) return null
  return (
    `Guard: only ${free} MB of RAM free (threshold ${min} MB). A session crashes near 200 MB free, and the machine's RAM is shared by every session, Docker and the browser. ` +
    "Before a build, a dev server, `npm ci` or a headless browser: stop idle dev servers (check the PID's command line), " +
    "wait for other sessions' builds, or ask the owner to close heavy apps. " +
    'For one command you may lower the threshold by prefixing it with GUARD_MIN_FREE_MB=<n>.'
  )
}

/**
 * What the guards say about one PreToolUse input: the first refusal, or null.
 * @param {{ tool_name?: string, tool_input?: { command?: string } }} input  the hook input
 * @returns {string | null}
 */
export function decide(input) {
  if (input?.tool_name !== 'Bash' && input?.tool_name !== 'PowerShell') return null
  const command = String((input.tool_input || {}).command || '')

  if (INCLUDE_ALL.test(command)) {
    return (
      "Guard: `supabase migration up --include-all` applies other branches' pending migrations to the shared local DB. " +
      'Apply only your own migration file.'
    )
  }

  if (DB_RESET.test(command) && !RESET_ACK.test(command)) {
    return (
      "Guard: a DB reset wipes the shared local DB, including other worktrees' unmerged migrations and test data. " +
      "Get the orchestrator's OK first (UPDATE message; without an orchestrator, check ListAgents and warn the other sessions), " +
      'then run it with `DB_RESET_OK=1` in front.'
    )
  }

  // The tool says which shell reads the command: a backslash escapes in bash, the backtick in PowerShell.
  return hookBypassDenial(command, input.tool_name === 'PowerShell' ? 'powershell' : 'bash') ?? ramDenial(command)
}

// The hook passes `pre-tool-use`; any other argument is a mistake worth saying so. Only when this
// file is the script node runs: orchestrator.mjs imports it.
const isMain = (() => {
  try {
    return import.meta.url === pathToFileURL(realpathSync(path.resolve(process.argv[1] ?? ''))).href // real paths: a symlinked checkout
  } catch {
    return false // argv[1] is not a file (`node -e`, a stray argument)
  }
})()
const [mode] = isMain ? process.argv.slice(2) : []
if (mode === 'pre-tool-use') {
  const reason = decide(readStdinJson())
  if (reason) deny(reason)
} else if (mode !== undefined) {
  console.error('usage: guards.mjs pre-tool-use')
  process.exit(1)
}
