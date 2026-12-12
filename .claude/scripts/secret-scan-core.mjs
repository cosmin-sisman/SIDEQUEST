// The commit secret scan's logic: the rules and their allowlist, the diff parser, the
// staged-changes and message scans, the reports, and `run()`, the CLI without its process.
// It exports functions and runs nothing on import; secret-scan.mjs is the CLI the commit-msg
// hook in .githooks/ calls, and the tests import this file.
//
// What it refuses: a commit that adds a likely secret, before the commit exists. A pushed key
// has to be rotated; an unpushed one only has to be removed. In a hook, `git diff --cached`
// reads the index git built for this very commit (`-a`, `-- <paths>`, `--amend`, a merge
// being concluded), so nothing has to guess from a command line what a commit will take.
// It costs a few git calls whatever the commit's size: one list, one rename list when files
// moved, one batch of blobs, the line diff in parts.
// A merge is judged by what it adds itself: the lines no parent had (a conflict's resolution,
// an edit made during the merge). What a parent brought was judged at its own commit.
// No gitleaks binary, on purpose: plain node, no install. These rules cover the common keys
// (cloud providers, Supabase service_role, database URLs with a password, private keys, AI
// providers, payment keys, tokens) and stay precise, since a false refusal blocks work.
//
// Only added lines are scanned, every file as text: UTF-16 (PowerShell 5.1's `>` writes it)
// is decoded, and a file `.gitattributes` marks `-diff` is read anyway. Only real binaries and
// lockfiles are skipped, and only after the env-file rule has seen their names. A finding never
// prints the secret: its file, line, rule and first four characters. A false positive is
// lifted with a `secret-scan: allow` comment on that line.
import { spawnSync } from 'node:child_process'
import { readFileSync, statSync } from 'node:fs'
import { posix, resolve } from 'node:path'

const MB = 1048576
/** How much diff (or message) is read by default; a commit past it is refused, not half scanned. */
export const DEFAULT_MAX_MB = 2
export const ALLOW_MARK = 'secret-scan: allow'

/**
 * @typedef {object} Finding
 * @property {string} file
 * @property {number} line     1-based line in the new file, 0 for a whole-file finding
 * @property {string} rule     the rule's id
 * @property {string} name     what the rule looks for
 * @property {string} preview  the first four characters and an ellipsis, never more
 */

/** @typedef {{ line: number, text: string }} AddedLine */

/**
 * How one path in the index differs from a base commit.
 * @typedef {object} Change
 * @property {string} status   git's letter: A added, M modified, D deleted, T type changed
 * @property {string} blob     the file's blob in the index (all zeros when deleted)
 * @property {boolean} binary  git calls it binary (a NUL in its start, or a `-diff` attribute)
 */

// ---------------------------------------------------------------------------------------------
// The allowlist: values that look like secrets and are not.

// Generated files whose hashes and ids would only cost time.
const LOCKFILES = ['package-lock.json', 'npm-shrinkwrap.json', 'yarn.lock', 'pnpm-lock.yaml', 'bun.lock', 'bun.lockb', 'Cargo.lock', 'composer.lock', 'Gemfile.lock', 'poetry.lock', 'go.sum']

// Published local-only values (a demo account's password every checkout already holds) that
// would otherwise look like secrets. Add yours here; never a real credential.
const KNOWN_DEMO_VALUES = []

// What a placeholder looks like. Word markers ignore case; short markers don't, so a random
// key that happens to contain "xXx" still counts.
const PLACEHOLDER_WORDS = /your[-_]|example|placeholder|changeme|replace[-_]?me|dummy/i
const PLACEHOLDER_MARKS = /<[^>]*>|\.\.\.|…|xxx|XXX|\*{4}/

/** True when a candidate value is a placeholder or a known demo value, not a secret. */
export function isPlaceholder(value) {
  return PLACEHOLDER_WORDS.test(value) || PLACEHOLDER_MARKS.test(value) || KNOWN_DEMO_VALUES.some((v) => value.includes(v))
}

// The local Supabase stack's database password, public in its docs
// (postgresql://postgres:postgres@127.0.0.1:54322/postgres); its roles all share it.
const LOCAL_DB_PASSWORDS = ['postgres']
// A password field that names itself (`user:password@`) or points elsewhere: `$VAR`, `${VAR}`,
// `$(cmd)`, `%VAR%`, `{name}` / `{{name}}` templates, `[YOUR-PASSWORD]` (Supabase's dashboard).
const PASSWORD_WORD = /^(?:pass(?:word|wd)?|pwd|pw|secret)$/i
const PASSWORD_REFERENCE = /^\$|\$[{(]|^%\w+%$|^\{|\{\{|^\[.*\]$/

// ---------------------------------------------------------------------------------------------
// Checks a rule's candidate must pass besides its pattern.

// Random keys mix digits and both cases; identifiers that share a prefix (`re_render_…`,
// a kebab-case `sk-proj-…` class name) don't.
function looksRandom(value) {
  return /\d/.test(value) && /[A-Z]/.test(value) && /[a-z]/.test(value)
}

// Random hex holds both digits and letters (32 digits with no letter: about 1 in 3·10^6);
// `sbp_0000…` and `shpat_aaaa…` are doc fillers.
function looksRandomHex(value) {
  const hex = value.slice(value.lastIndexOf('_') + 1)
  return /\d/.test(hex) && /[a-f]/i.test(hex)
}

// Hugging Face tokens are 34 random letters: about 17 of each case. A camelCase identifier
// after `hf_` has a handful of capitals. Fewer than 6 of either case: about 1 real token in 10^5.
function looksRandomLetters(value) {
  const letters = value.slice(value.indexOf('_') + 1)
  return (letters.match(/[A-Z]/g) || []).length >= 6 && (letters.match(/[a-z]/g) || []).length >= 6
}

/** A database URL's password that is a real one: not empty, local, a placeholder or a reference. */
function isRealPassword(_value, match) {
  const password = match[2]
  if (!password || LOCAL_DB_PASSWORDS.includes(password)) return false
  return !PASSWORD_WORD.test(password) && !PASSWORD_REFERENCE.test(password) && !isPlaceholder(password)
}

/**
 * A JWT that acts above RLS: Supabase's service_role (or supabase_admin). The publishable /
 * anon key and user sessions decode to other roles and are not secrets.
 */
export function isPrivilegedJwt(token) {
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'))
    return payload?.role === 'service_role' || payload?.role === 'supabase_admin'
  } catch {
    return false
  }
}

// ---------------------------------------------------------------------------------------------
// The rules.

/**
 * Rules that look at one line. `pattern` finds a candidate; it is dropped when it is a
 * placeholder (unless `keepPlaceholders`) or when `accept(value, match)` says no.
 */
export const LINE_RULES = [
  { id: 'supabase-secret-key', name: 'Supabase secret key', pattern: /\bsb_secret_[A-Za-z0-9_-]{20,}/g },
  // A personal access token acts as its owner on every project they reach (CLI, Management
  // API, the MCP). `sbp_v0_` is accepted in case newer tokens carry a version (unverified);
  // the 40 hex digits keep the rule precise either way.
  { id: 'supabase-access-token', name: 'Supabase personal access token', pattern: /\bsbp_(?:v0_)?[0-9a-f]{40}(?![0-9A-Za-z_])/g, accept: looksRandomHex },
  // `postgres://user:password@host` anywhere, not only in env files (an env file's own rule
  // skips URLs). The password must be URL-encoded, so it holds no `/`, `?`, `#` or `@`: a port
  // and a path followed by an `@` in a query stay out. Only the password is judged.
  {
    id: 'database-url-password',
    name: 'database URL with a password',
    pattern: /\bpostgres(?:ql)?(?:\+[a-z0-9]+)?:\/\/([^\s:@/?#'"`]*):([^\s@/?#'"`]*)@(?=[^\s@'"`])/gi,
    accept: isRealPassword,
    keepPlaceholders: true,
  },
  // A JWT is base64url, so placeholder markers would only hide real ones: the payload decides.
  { id: 'supabase-service-jwt', name: 'Supabase service_role JWT', pattern: /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g, accept: isPrivilegedJwt, keepPlaceholders: true },
  // Anthropic API and Admin API keys (sk-ant-api03-…, sk-ant-admin01-…) and Claude OAuth tokens
  // (sk-ant-oat01-…, sk-ant-ort01-…): 93 base64url characters and "AA" after the prefix today;
  // 80 or more leaves room for a format change without matching anything shorter.
  { id: 'anthropic-api-key', name: 'Anthropic API key', pattern: /\bsk-ant-(?:api|admin|oat|ort)\d{2}-[A-Za-z0-9_-]{80,}/g },
  // OpenAI project, service-account and admin keys (long, random), and legacy keys, which hold
  // "T3BlbkFJ" (base64 of "OpenAI") between two runs of 20 characters.
  {
    id: 'openai-api-key',
    name: 'OpenAI API key',
    pattern: /\bsk-(?:proj|svcacct|admin)-[A-Za-z0-9_-]{40,}|\bsk-[A-Za-z0-9]{20}T3BlbkFJ[A-Za-z0-9]{20}(?![A-Za-z0-9_-])/g,
    accept: looksRandom,
  },
  { id: 'github-token', name: 'GitHub token', pattern: /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{50,})\b/g },
  // GitLab personal access tokens: 20 characters, or longer in the routable format (GitLab 18).
  { id: 'gitlab-token', name: 'GitLab personal access token', pattern: /\bglpat-[A-Za-z0-9_-]{20,}/g },
  // npm access tokens (classic and granular): 36 base62 characters, the last six a checksum.
  // npm's own env variables (`npm_config_cache`) hold underscores, which stop the match.
  { id: 'npm-token', name: 'npm access token', pattern: /\bnpm_[A-Za-z0-9]{36}(?![A-Za-z0-9_-])/g },
  { id: 'huggingface-token', name: 'Hugging Face token', pattern: /\bhf_[A-Za-z]{34}(?![A-Za-z0-9_-])/g, accept: looksRandomLetters },
  { id: 'aws-access-key', name: 'AWS access key id', pattern: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g },
  { id: 'stripe-live-key', name: 'Stripe live key', pattern: /\b[rs]k_live_[0-9A-Za-z]{20,}\b/g },
  // Resend publishes no format; keys look like re_<8>_<24> of base62, so both segments are
  // bounded and the value must look random.
  { id: 'resend-api-key', name: 'Resend API key', pattern: /\bre_[A-Za-z0-9]{6,12}_[A-Za-z0-9]{20,40}(?![A-Za-z0-9_])/g, accept: looksRandom },
  { id: 'sendgrid-api-key', name: 'SendGrid API key', pattern: /\bSG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}(?![A-Za-z0-9_-])/g },
  // Shopify admin, custom-app, private-app tokens and shared secrets.
  { id: 'shopify-token', name: 'Shopify access token', pattern: /\bshp(?:at|ca|pa|ss)_[a-fA-F0-9]{32}(?![A-Za-z0-9_])/g, accept: looksRandomHex },
  // DigitalOcean personal (dop), OAuth (doo) and refresh (dor) tokens.
  { id: 'digitalocean-token', name: 'DigitalOcean token', pattern: /\bdo[opr]_v1_[a-f0-9]{64}(?![A-Za-z0-9_])/g, accept: looksRandomHex },
  { id: 'slack-token', name: 'Slack token', pattern: /\bxox[abprs]-[0-9]{6,}-[0-9A-Za-z-]{8,}/g },
  // Webhook URLs carry their secret in the path.
  { id: 'slack-webhook', name: 'Slack webhook URL', pattern: /https:\/\/hooks\.slack\.com\/services\/T[A-Z0-9]{6,}\/B[A-Z0-9]{6,}\/[A-Za-z0-9]{20,}/g },
  { id: 'discord-webhook', name: 'Discord webhook URL', pattern: /https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/api\/webhooks\/\d{15,22}\/[A-Za-z0-9_-]{50,}/g },
  { id: 'google-api-key', name: 'Google API key', pattern: /\bAIza[0-9A-Za-z_-]{35}(?![0-9A-Za-z_-])/g },
]

// PEM private keys count only with a base64 body after the header (same line after an escaped
// \n, or within the next lines), so docs that show the header alone pass.
const PEM_HEADER = /-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED |PGP )?PRIVATE KEY(?: BLOCK)?-----/
const PEM_BODY_INLINE = /-----(?:\\r)?\\n[A-Za-z0-9+/]{20,}/
const PEM_BODY_LINE = /^[A-Za-z0-9+/]{40,}={0,2}$/
const PEM_LOOKAHEAD = 4

// A private or symmetric JWK: `"d"` (RSA, EC, OKP) or `"k"` (oct) with a key-sized value, and a
// `"kty"` near it in the same block. Quotes may be escaped (a JWK inside an env string).
const JWK_SECRET_MEMBER = /(?:^|[\s{,])\\?["']?(d|k)\\?["']?\s*:\s*\\?["']([A-Za-z0-9_-]{16,})\\?["']/
const JWK_KTY = /\\?["']?kty\\?["']?\s*:/
const JWK_NEIGHBOURHOOD = 8

// Env files: `.env`, `.env.local`, `.env.production.local`, `prod.env`. Templates are committed.
const ENV_FILE = /^(?:\.env(?:\..+)?|.+\.env)$/i
const ENV_TEMPLATE = /\.(?:example|sample|template|dist|defaults)$/i
const ENV_ASSIGNMENT = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_.]*)\s*=\s*(.*)$/
const SECRET_NAME = /pass(?:word|wd)|(?:^|_)pwd(?:_|$)|secret|token|api_?key|private_?key|signing_?key|access_?key|credential/i
const MIN_ENV_SECRET = 16

function preview(value) {
  return `${value.slice(0, 4)}…`
}

const isEnvFile = (path) => ENV_FILE.test(posix.basename(path))
const isEnvTemplate = (path) => ENV_TEMPLATE.test(posix.basename(path))
const isLockfile = (path) => LOCKFILES.includes(posix.basename(path))

// ---------------------------------------------------------------------------------------------
// Scanning lines.

/** Splits added lines into runs of consecutive line numbers: a multi-line key lives in one. */
function blocks(added) {
  const runs = []
  for (const l of added) {
    const run = runs[runs.length - 1]
    if (run && run[run.length - 1].line + 1 === l.line) run.push(l)
    else runs.push([l])
  }
  return runs
}

function lineRuleFindings(file, l) {
  const found = []
  for (const rule of LINE_RULES) {
    for (const m of l.text.matchAll(rule.pattern)) {
      const value = m[0]
      if (!rule.keepPlaceholders && isPlaceholder(value)) continue
      if (rule.accept && !rule.accept(value, m)) continue
      found.push({ file, line: l.line, rule: rule.id, name: rule.name, preview: preview(value) })
      break // one finding per rule and line is enough to refuse
    }
  }
  return found
}

function privateKeyFindings(file, run) {
  const found = []
  run.forEach((l, i) => {
    const header = PEM_HEADER.exec(l.text)
    if (!header || l.text.includes(ALLOW_MARK)) return
    const after = run.slice(i + 1, i + 1 + PEM_LOOKAHEAD)
    const hasBody = PEM_BODY_INLINE.test(l.text.slice(header.index)) || after.some((n) => PEM_BODY_LINE.test(n.text.trim().replace(/^["'`]|["'`,]+$/g, '')))
    if (hasBody) found.push({ file, line: l.line, rule: 'private-key', name: 'PEM private key', preview: preview(header[0]) })
  })
  return found
}

function jwkFindings(file, run) {
  const found = []
  run.forEach((l, i) => {
    const member = JWK_SECRET_MEMBER.exec(l.text)
    if (!member || l.text.includes(ALLOW_MARK) || isPlaceholder(member[2])) return
    const near = run.slice(Math.max(0, i - JWK_NEIGHBOURHOOD), i + JWK_NEIGHBOURHOOD + 1)
    if (near.some((n) => JWK_KTY.test(n.text))) found.push({ file, line: l.line, rule: 'private-jwk', name: member[1] === 'd' ? 'private JWK' : 'symmetric JWK', preview: preview(member[2]) })
  })
  return found
}

/** `NAME_SECRET=value` in an env file: a value of 16+ characters that is no placeholder. */
function envAssignmentFinding(file, l) {
  const m = ENV_ASSIGNMENT.exec(l.text)
  if (!m || !SECRET_NAME.test(m[1])) return null
  let value = m[2].trim()
  const quote = value[0]
  if (quote === '"' || quote === "'") {
    const end = value.indexOf(quote, 1)
    value = end === -1 ? value.slice(1) : value.slice(1, end)
  } else value = value.replace(/\s+#.*$/, '')
  if (value.length < MIN_ENV_SECRET || isPlaceholder(value)) return null
  if (/^\$[{(]/.test(value)) return null // a reference to another variable
  if (/^[a-z][a-z0-9+.-]*:\/\/[^@\s]*$/i.test(value)) return null // a URL without credentials
  return { file, line: l.line, rule: 'env-secret', name: `secret in an env file (${m[1]})`, preview: preview(value) }
}

/**
 * Every finding in a file's added lines.
 * @param {string} file
 * @param {AddedLine[]} added
 * @returns {Finding[]}
 */
export function scanLines(file, added) {
  const findings = []
  const env = isEnvFile(file)
  for (const l of added) {
    if (l.text.includes(ALLOW_MARK)) continue
    findings.push(...lineRuleFindings(file, l))
    const assignment = env && envAssignmentFinding(file, l)
    if (assignment) findings.push(assignment)
  }
  for (const run of blocks(added)) findings.push(...privateKeyFindings(file, run), ...jwkFindings(file, run))
  return findings.sort((a, b) => a.line - b.line)
}

/** Scans a whole text as if every line were added (commit messages, the repository sweep). */
export function scanText(file, text) {
  return scanLines(
    file,
    String(text)
      .split('\n')
      .map((t, i) => ({ line: i + 1, text: t.replace(/\r$/, '') })),
  )
}

/**
 * Whole-file rule: an env file that isn't a template, added or changed. It reads the list of
 * changed files, so a binary, UTF-16 or `-diff` env file is refused like any other. In a merge
 * only an env file no parent had counts: a parent's was judged at its own commit. Deleting one
 * is fine. `waived(path, change)` says the staged file holds a `secret-scan: allow` line, which
 * lifts the file refusal (its added lines are still scanned).
 * @param {Map<string, Change>[]} lists  per base (HEAD first, then each merged commit): what differs from it
 * @param {(path: string, change: Change) => boolean} [waived]
 * @returns {Finding[]}
 */
export function envFileFindings(lists, waived = () => false) {
  return envFileCandidates(lists)
    .filter(([path, change]) => !waived(path, change))
    .map(([path]) => ({ file: path, line: 0, rule: 'env-file', name: 'env file (gitignored: local secrets live there)', preview: '' }))
}

/**
 * The env files the rule refuses unless waived: added or changed, no template, and in a merge
 * new to every parent. scanStaged reads their bytes (for the waiver) before the rule runs.
 * @param {Map<string, Change>[]} lists
 * @returns {[string, Change][]}
 */
export function envFileCandidates(lists) {
  const [first = new Map(), ...parents] = lists
  return [...first].filter(([path, change]) => change.status !== 'D' && isEnvFile(path) && !isEnvTemplate(path) && (!parents.length || lists.every((l) => l.get(path)?.status === 'A')))
}

// ---------------------------------------------------------------------------------------------
// Text encodings: what git calls binary may still be text.

/**
 * How a file's bytes hold text: UTF-16 by its byte order mark, or by NULs on every other byte
 * (ASCII in UTF-16 without a mark); UTF-8 when there is no NUL at all (a file git calls binary
 * only because `.gitattributes` says `-diff` or `binary`); null for a real binary.
 * @param {Buffer} bytes  the file, or its start
 * @returns {'utf8' | 'utf16le' | 'utf16be' | null}
 */
export function textEncoding(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return 'utf16le'
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return 'utf16be'
  let even = 0
  let odd = 0
  for (let i = 0; i < bytes.length; i++) if (bytes[i] === 0) i % 2 ? odd++ : even++
  if (!even && !odd) return 'utf8'
  // UTF-16 text is mostly ASCII, so about every other byte is a NUL, and all on one side.
  if (odd >= bytes.length / 4 && even <= odd / 16) return 'utf16le'
  if (even >= bytes.length / 4 && odd <= even / 16) return 'utf16be'
  return null
}

/** A whole file's text, decoded as `textEncoding` says; a real binary as Latin-1, so ASCII in it still reads. */
export function decodeText(bytes) {
  const encoding = textEncoding(bytes)
  if (encoding === 'utf16le') return bytes.toString('utf16le')
  if (encoding === 'utf16be') return Buffer.from(bytes.subarray(0, bytes.length & ~1)).swap16().toString('utf16le')
  return bytes.toString(encoding === 'utf8' ? 'utf8' : 'latin1')
}

/** A byte string (one character per byte, as the parser reads git's output) → the UTF-8 text it holds. */
const utf8 = (bytes) => Buffer.from(bytes, 'latin1').toString('utf8')

/**
 * One line of a UTF-16 file as `git diff --text` hands it over. git splits lines at every 0x0A
 * byte: in UTF-16LE a line after the first starts with the 0x00 half of the newline before it,
 * in UTF-16BE each line ends with the 0x00 half of its own. An odd length means that stray
 * byte is there; without it, the rest is whole code units.
 */
function utf16Line(bytes, bigEndian) {
  let b = Buffer.from(bytes, 'latin1')
  if (b.length % 2) b = bigEndian ? b.subarray(0, -1) : b.subarray(1)
  if (bigEndian) b.swap16()
  return b.toString('utf16le').replace(/^\uFEFF/, '').replace(/\r$/, '')
}

/** A file's added lines (byte strings) as text: `encoding` when known, else UTF-8, or UTF-16LE when NULs make up much of them. */
function decodeLines(lines, encoding) {
  if (!encoding) {
    const bytes = lines.map((l) => l.bytes).join('\n')
    const nuls = bytes.length - bytes.replaceAll('\0', '').length
    encoding = nuls && nuls >= bytes.length / 4 ? 'utf16le' : 'utf8'
  }
  return lines.map(({ line, bytes }) => ({ line, text: encoding === 'utf8' ? utf8(bytes).replace(/\r$/, '') : utf16Line(bytes, encoding === 'utf16be') }))
}

// ---------------------------------------------------------------------------------------------
// git's output → what changed, and the added lines.

/**
 * Parses `git diff --raw --numstat -z --no-renames --full-index`: per path its status, its blob
 * in the index and whether git calls it binary (numstat's `-`).
 * @param {string} text
 * @returns {Map<string, Change>}
 */
export function parseChanges(text) {
  const changes = new Map()
  const fields = String(text).split('\0')
  for (let i = 0; i < fields.length; i++) {
    if (fields[i].startsWith(':')) {
      // `:<old mode> <new mode> <old blob> <new blob> <status>`, then the path.
      const [, , , blob = '', status = ''] = fields[i].slice(1).split(' ')
      changes.set(fields[++i], { status: status[0], blob, binary: false })
    } else {
      const m = /^(-|\d+)\t(-|\d+)\t([\s\S]*)$/.exec(fields[i])
      const change = m && changes.get(m[3])
      if (change) change.binary = m[1] === '-'
    }
  }
  return changes
}

/** C-style quoted path from git (`"a/x\"y"`) → its bytes, as a byte string. */
function unquote(s) {
  if (!s.startsWith('"') || !s.endsWith('"')) return s
  const escapes = { a: '\x07', b: '\b', t: '\t', n: '\n', v: '\v', f: '\f', r: '\r' }
  let bytes = ''
  const body = s.slice(1, -1)
  for (let i = 0; i < body.length; i++) {
    if (body[i] !== '\\') bytes += body[i]
    else if (/[0-7]/.test(body[i + 1])) {
      bytes += String.fromCharCode(parseInt(body.slice(i + 1, i + 4), 8))
      i += 3
    } else bytes += escapes[body[++i]] ?? body[i]
  }
  return bytes
}

/** The path in `diff --git a/P b/P` (both halves are equal unless the file was renamed). */
function headerPath(line) {
  const s = line.slice('diff --git '.length)
  const half = (s.length - 5) / 2
  if (Number.isInteger(half) && s.startsWith('a/') && s.slice(2, 2 + half) === s.slice(5 + half)) return s.slice(2, 2 + half)
  const m = /^"?a\/(.*?)"? "?b\/(.*?)"?$/.exec(s)
  return m ? m[2] : s
}

/**
 * Parses `git diff -U0` output, as bytes (a Buffer) or text: per file its path and its added
 * lines, numbered as in the new file. `encodings` names the UTF-16 files by path; the others
 * are UTF-8 (see decodeLines).
 * @param {Buffer | string} input
 * @param {Map<string, 'utf16le' | 'utf16be'>} [encodings]
 * @returns {{ path: string, added: AddedLine[] }[]}
 */
export function parseDiff(input, encodings = new Map()) {
  const bytes = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8')
  const files = []
  let file = null
  let inHunk = false
  let lineNo = 0
  for (const raw of bytes.toString('latin1').split('\n')) {
    const line = raw.endsWith('\r') ? raw.slice(0, -1) : raw
    if (line.startsWith('diff --git ')) {
      file = { path: utf8(headerPath(line)), lines: [] }
      files.push(file)
      inHunk = false
    } else if (!file) continue
    else if (line.startsWith('@@')) {
      const m = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line)
      lineNo = m ? Number(m[1]) : 0
      inHunk = true
    } else if (!inHunk) {
      // git ends a `+++` path that holds a space with a tab, as GNU diff does.
      const target = line.startsWith('+++ b/') || line.startsWith('+++ "b/') ? line.slice(4).replace(/\t$/, '') : /^(?:rename|copy) to /.test(line) ? line.slice(line.indexOf(' to ') + 4) : null
      if (target) file.path = utf8(unquote(target)).replace(/^b\//, '')
    } else if (raw.startsWith('+')) file.lines.push({ line: lineNo++, bytes: raw.slice(1) }) // raw: a UTF-16 line may end in 0x0D
    else if (raw.startsWith(' ')) lineNo++
  }
  return files.map(({ path, lines }) => ({ path, added: decodeLines(lines, encodings.get(path)) }))
}

/**
 * The lines a commit adds, from one parsed diff per base: a line counts when it is added
 * against every base. One base (a plain commit): all its added lines. A merge: only what no
 * parent had. Every diff numbers the lines of the same index file, so the numbers compare.
 * @param {{ path: string, added: AddedLine[] }[][]} perBase
 */
export function addedInEvery(perBase) {
  const [first = [], ...parents] = perBase
  const lineSets = parents.map((files) => new Map(files.map((f) => [f.path, new Set(f.added.map((l) => l.line))])))
  return first.map((f) => ({ ...f, added: f.added.filter((l) => lineSets.every((m) => m.get(f.path)?.has(l.line))) })).filter((f) => f.added.length)
}

/** Every finding in the added lines of parsed diff files. Lockfiles are skipped. */
function scanFiles(files) {
  return files.filter((f) => !isLockfile(f.path)).flatMap((f) => scanLines(f.path, f.added))
}

/** Every finding in a `git diff -U0` output's added lines. Lockfiles are skipped. */
export function scanDiff(input, encodings) {
  return scanFiles(parseDiff(input, encodings))
}

// ---------------------------------------------------------------------------------------------
// What a commit takes: the staged diff, and the message.

// Flags that make every diff the same whatever the user's config says: no external diff or
// textconv, unquoted UTF-8 paths, no colour, paths from the top. The list of changed files
// keeps git's binary mark (numstat's `-`), which picks the files whose bytes are looked at; the
// list of renames says which added paths are moved files, and its full blob ids (`--no-abbrev`)
// which of them moved unchanged. The line diff reads every file it
// is given as text (`--text`), pairs a moved file with its old path (`-M`, whatever
// diff.renames says), and leaves out the old content of deleted files (`-D`), which adds nothing.
const DIFF_FLAGS = ['--cached', '--no-color', '--no-ext-diff', '--no-textconv', '--no-relative']
const LIST_ARGS = ['-c', 'core.quotePath=false', 'diff', ...DIFF_FLAGS, '--raw', '--numstat', '-z', '--no-renames', '--full-index']
const RENAMES_ARGS = ['-c', 'core.quotePath=false', 'diff', ...DIFF_FLAGS, '--raw', '-z', '-M', '--no-abbrev']
const LINES_ARGS = ['-c', 'core.quotePath=false', 'diff', ...DIFF_FLAGS, '-U0', '--text', '-M', '--irreversible-delete', '--src-prefix=a/', '--dst-prefix=b/']
// A list of file names is not content: it has its own, larger limit and stays out of the cap.
const LIST_MAX_BYTES = 64 * MB
// As much of a file as git reads to call it binary; enough to tell UTF-16 from a real binary.
const HEAD_BYTES = 8000
// How much one `git cat-file --batch` may print; the blobs it could not deliver are read one by one.
const BATCH_MAX_BYTES = 64 * MB
// Pathspecs go to git in parts, well under Windows' 32 767-character command line.
const PATHSPEC_CHARS = 16000

/**
 * Where git runs: the directory, the environment (a hook's GIT_INDEX_FILE with it) and
 * `spawn`, which is spawnSync or a test's wrapper around it.
 * @typedef {{ cwd: string, env: NodeJS.ProcessEnv, spawn: typeof spawnSync }} Git
 */

/**
 * Runs git; past `maxBytes` of output it keeps the whole lines read so far and says `tooBig`.
 * @param {Git} git
 * @returns {{ ok: true, out: Buffer, tooBig: boolean } | { ok: false, error: string }}
 */
function runGit(git, args, maxBytes) {
  const r = git.spawn('git', args, { cwd: git.cwd, env: git.env, maxBuffer: maxBytes, windowsHide: true })
  const tooBig = r.error?.code === 'ENOBUFS'
  if (r.error && !tooBig) return { ok: false, error: r.error.message }
  if (!tooBig && r.status !== 0) return { ok: false, error: String(r.stderr || '').trim().split('\n')[0] || `git exited with ${r.status}` }
  let out = r.stdout ?? Buffer.alloc(0)
  if (tooBig) out = out.subarray(0, out.lastIndexOf(10) + 1)
  return { ok: true, out, tooBig }
}

/** One blob's bytes, or its first `maxBytes`; null when git can't read it. */
function readBlob(git, blob, maxBytes) {
  const r = git.spawn('git', ['cat-file', 'blob', blob], { cwd: git.cwd, env: git.env, maxBuffer: maxBytes, windowsHide: true })
  if (r.error?.code === 'ENOBUFS' || (!r.error && r.status === 0)) return r.stdout ?? Buffer.alloc(0)
  return null
}

/**
 * Blobs' bytes, each up to its own limit, from one `git cat-file --batch` for the whole scan
 * (a spawn costs tens of milliseconds on Windows, and a commit may hold hundreds of images).
 * Its input is one object id per line; its output, per object, `<oid> <type> <size>\n`, the
 * bytes and a newline, or `<oid> missing\n`. What the batch did not deliver far enough (its
 * output past BATCH_MAX_BYTES: a commit of big binaries) is read one blob at a time.
 * @param {Git} git
 * @param {Map<string, number>} wanted  blob → how many of its first bytes are needed
 * @returns {Map<string, Buffer | null>}  null: git can't read it
 */
function readBlobs(git, wanted) {
  const got = new Map()
  if (!wanted.size) return got
  const ids = [...wanted.keys()]
  const r = git.spawn('git', ['cat-file', '--batch'], { cwd: git.cwd, env: git.env, input: `${ids.join('\n')}\n`, maxBuffer: BATCH_MAX_BYTES, windowsHide: true })
  const out = !r.error || r.error.code === 'ENOBUFS' ? (r.stdout ?? Buffer.alloc(0)) : Buffer.alloc(0)
  let pos = 0
  for (const id of ids) {
    const eol = out.indexOf(10, pos)
    if (eol === -1) break
    const [, , size] = out.toString('latin1', pos, eol).split(' ')
    if (size === undefined) {
      got.set(id, null) // `<oid> missing` (or `ambiguous`)
      pos = eol + 1
      continue
    }
    if (!/^\d+$/.test(size)) break
    const need = Math.min(Number(size), wanted.get(id))
    if (out.length - (eol + 1) < need) break // cut off before the part the scan needs
    got.set(id, out.subarray(eol + 1, eol + 1 + need))
    pos = eol + 1 + Number(size) + 1
  }
  for (const id of ids) if (!got.has(id)) got.set(id, readBlob(git, id, wanted.get(id)))
  return got
}

/**
 * The commits a merge being committed brings in: MERGE_HEAD, one per line (several in an
 * octopus). Empty when no merge is in progress. git writes it for a merge concluded with
 * `git commit`, and during `git merge` before commit-msg (after pre-merge-commit).
 * @returns {{ heads: string[] } | { error: string }}
 */
function mergeHeads(git) {
  const where = runGit(git, ['rev-parse', '--git-path', 'MERGE_HEAD'], MB)
  if (!where.ok) return { error: where.error }
  try {
    const text = readFileSync(resolve(git.cwd, where.out.toString('utf8').trim()), 'utf8')
    const lines = text.split('\n').map((l) => l.trim())
    return { heads: lines.filter((l) => /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/i.test(l)) }
  } catch (e) {
    return e?.code === 'ENOENT' ? { heads: [] } : { error: `cannot read MERGE_HEAD (${e?.code || e?.message || e})` }
  }
}

/**
 * Parses `git diff --raw -z -M --no-abbrev`: per moved file its old path, and whether it moved
 * unchanged. Only equal blob ids say that: git's similarity score is an estimate from hashes of
 * the lines, and a moved file with one line swapped for another of the same length and hash
 * prints R100 too. Each record is `:<old mode> <new mode> <old blob> <new blob> <status>`, then
 * the path, or the old and the new path for R and C.
 * @param {string} text
 * @returns {Map<string, { from: string, unchanged: boolean }>}  new path → old path
 */
export function parseRenames(text) {
  const pairs = new Map()
  const fields = String(text).split('\0')
  for (let i = 0; i < fields.length && fields[i].startsWith(':'); ) {
    const [, , oldBlob, newBlob, status = ''] = fields[i].slice(1).split(' ')
    if (status[0] === 'R') pairs.set(fields[i + 2], { from: fields[i + 1], unchanged: oldBlob === newBlob })
    i += /^[RC]/.test(status) ? 3 : 2
  }
  return pairs
}

/**
 * The renames in the index against `base`, from one `git diff -M --raw` over the whole index:
 * git pairs a moved file with its old path only within one call, so asking per part of the
 * paths would lose the pairs of a big move. With no path both added and deleted in `list` (the
 * `--no-renames` listing) there can be no rename, and git is not asked.
 * @param {Git} git
 * @param {Map<string, Change>} list
 * @returns {{ pairs: Map<string, { from: string, unchanged: boolean }> } | { error: string }}
 */
function renamesAgainst(git, base, list) {
  const statuses = new Set([...list.values()].map((c) => c.status))
  if (!statuses.has('A') || !statuses.has('D')) return { pairs: new Map() }
  const r = runGit(git, [...RENAMES_ARGS, ...(base ? [base] : []), '--', ':/'], LIST_MAX_BYTES)
  if (!r.ok || r.tooBig) return { error: r.ok ? 'the list of renamed files is over 64 MB' : r.error }
  return { pairs: parseRenames(r.out.toString('utf8')) }
}

/** Units of paths (a moved file and its old path stay together) in parts whose pathspecs stay under PATHSPEC_CHARS. */
function pathChunks(units) {
  const chunks = []
  let size = 0
  for (const unit of units) {
    const length = unit.reduce((n, p) => n + p.length + 20, 0) // the magic prefix and the quoting Windows adds
    if (!chunks.length || size + length > PATHSPEC_CHARS) {
      chunks.push([])
      size = 0
    }
    chunks[chunks.length - 1].push(...unit.map((p) => `:(top,literal)${p}`))
    size += length
  }
  return chunks
}

/**
 * The files whose added lines may be read: changed against every base and not deleted, no
 * lockfile, no pure rename (a file moved unchanged holds only what a base had).
 * @param {Map<string, Change>[]} lists
 * @param {Set<string>} pure  paths that are an unchanged move against some base
 * @returns {[string, Change][]}
 */
function textCandidates(lists, pure) {
  const [first, ...parents] = lists
  return [...first].filter(([path, change]) => change.status !== 'D' && !isLockfile(path) && !pure.has(path) && parents.every((l) => l.has(path)))
}

/**
 * The candidates that are text: a file git calls binary is judged by its first bytes, so UTF-16
 * and a `-diff` text file are read, and a real binary is not; the UTF-16 ones come back with
 * their encoding.
 * @param {[string, Change][]} candidates
 * @param {(change: Change) => Buffer} head  a file's first bytes
 */
function textFiles(candidates, head) {
  const paths = []
  const encodings = new Map()
  for (const [path, change] of candidates) {
    // A file git can't read comes back empty and is read as text: scanning too much costs time, too little a key.
    const encoding = change.binary ? textEncoding(head(change)) : 'utf8'
    if (!encoding) continue
    paths.push(path)
    if (encoding !== 'utf8') encodings.set(path, encoding)
  }
  return { paths, encodings }
}

/**
 * The added lines of `paths` in the index against `base` (null: HEAD, or the empty tree before
 * the first commit), read in parts. A moved file goes with its old path (`renames`) in the same
 * part, so that git pairs them and shows only what changed in it. Past `budget` bytes it stops
 * and says `tooBig`.
 * @param {Git} git
 */
function readAddedLines(git, { base, paths, renames, encodings, budget }) {
  const parts = []
  let used = 0
  const units = paths.map((p) => (renames.has(p) ? [renames.get(p).from, p] : [p]))
  for (const chunk of pathChunks(units)) {
    if (used >= budget) return { used, tooBig: true, files: parseDiff(Buffer.concat(parts), encodings) }
    const r = runGit(git, [...LINES_ARGS, ...(base ? [base] : []), '--', ...chunk], budget - used)
    if (!r.ok) return { error: r.error }
    parts.push(r.out)
    used += r.out.length
    if (r.tooBig) return { used, tooBig: true, files: parseDiff(Buffer.concat(parts), encodings) }
  }
  return { used, tooBig: false, files: parseDiff(Buffer.concat(parts), encodings) }
}

/**
 * Scans the staged changes: the index against HEAD (an unborn HEAD is the empty tree). While a
 * merge is being committed (MERGE_HEAD), only what the merge adds itself: lines added against
 * HEAD and against every merged commit, and env files no parent had. In a hook, git points
 * GIT_INDEX_FILE at the index of the commit being made (commit-msg as much as pre-commit),
 * which the inherited `env` passes on. A file moved unchanged is not read at all; a moved file
 * that changed shows only its changes. The blobs whose bytes the rules need are read in one
 * `git cat-file --batch`.
 * @param {{ cwd?: string, env?: NodeJS.ProcessEnv, maxBytes?: number, spawn?: typeof spawnSync }} [options]
 *   `spawn`: how git is started (a test counts the calls)
 * @returns {{ findings: Finding[], merge?: boolean, tooBig?: boolean, error?: string }}
 *   `tooBig`: the diff was over `maxBytes` and only its start was scanned
 */
export function scanStaged({ cwd = process.cwd(), env = process.env, maxBytes = DEFAULT_MAX_MB * MB, spawn = spawnSync } = {}) {
  const git = { cwd, env, spawn }
  const merging = mergeHeads(git) // also the "not a git repository" error, which `git diff` words badly
  if (merging.error) return { findings: [], error: merging.error }
  const bases = [null, ...merging.heads]
  const merge = bases.length > 1

  const lists = []
  const renames = []
  for (const base of bases) {
    const r = runGit(git, [...LIST_ARGS, ...(base ? [base] : []), '--', ':/'], LIST_MAX_BYTES)
    if (!r.ok || r.tooBig) return { findings: [], error: r.ok ? 'the list of changed files is over 64 MB' : r.error }
    const list = parseChanges(r.out.toString('utf8'))
    const moved = renamesAgainst(git, base, list)
    if (moved.error) return { findings: [], error: moved.error }
    lists.push(list)
    renames.push(moved.pairs)
  }
  // Moved unchanged (the same blob) against one base: added against every base it can't be.
  const pure = new Set(renames.flatMap((pairs) => [...pairs].filter(([, r]) => r.unchanged).map(([path]) => path)))
  const candidates = textCandidates(lists, pure)

  // The bytes the rules read, in one batch: each env file whole (its waiver line), and the
  // start of each file git calls binary (its encoding).
  const wanted = new Map()
  const want = (change, n) => wanted.set(change.blob, Math.max(wanted.get(change.blob) ?? 0, n))
  for (const [, change] of envFileCandidates(lists)) want(change, maxBytes)
  for (const [, change] of candidates) if (change.binary) want(change, HEAD_BYTES)
  const blobs = readBlobs(git, wanted)
  const bytes = (change) => blobs.get(change.blob) ?? Buffer.alloc(0)

  const findings = envFileFindings(lists, (_path, change) => decodeText(bytes(change)).includes(ALLOW_MARK))
  const { paths, encodings } = textFiles(candidates, (change) => bytes(change).subarray(0, HEAD_BYTES))
  const perBase = []
  let budget = maxBytes
  let tooBig = false
  for (const [i, base] of (paths.length ? bases : []).entries()) {
    const read = readAddedLines(git, { base, paths, renames: renames[i], encodings, budget })
    if (read.error) return { findings: [], error: read.error }
    perBase.push(read.files)
    budget -= read.used
    tooBig = read.tooBig
    if (tooBig) break
  }
  // A cut-off read still refuses what it found; a merge's lines need every base read in full.
  const added = tooBig && merge ? [] : addedInEvery(perBase)
  return { findings: [...findings, ...scanFiles(added)], merge, tooBig }
}

// `git commit -v` (or commit.verbose) puts the diff below a scissors line in the message file,
// and git cuts it off before it stores the message. Its removed lines would otherwise refuse
// the commit that takes a key out. (With `-F` and no verbose, git keeps text below a scissors
// line someone typed; that much is left unscanned.)
const SCISSORS = /^\S{1,4} -{24} >8 -{24}$/

/** The part of a message file git will keep: everything above a scissors line. */
export function messageText(text) {
  const lines = String(text).split('\n')
  const cut = lines.findIndex((l) => SCISSORS.test(l.replace(/\r$/, '')))
  return (cut === -1 ? lines : lines.slice(0, cut)).join('\n')
}

/**
 * Scans a commit message file (commit-msg passes `.git/COMMIT_EDITMSG`, or `.git/MERGE_MSG` in `git merge`).
 * @returns {{ findings: Finding[], tooBig?: boolean, error?: string }}
 */
export function scanMessageFile(path, { maxBytes = DEFAULT_MAX_MB * MB } = {}) {
  try {
    if (statSync(path).size > maxBytes) return { findings: [], tooBig: true }
    return { findings: scanText('(commit message)', messageText(readFileSync(path, 'utf8'))) }
  } catch (e) {
    return { findings: [], error: `cannot read ${path} (${e?.code || e?.message || e})` }
  }
}

// ---------------------------------------------------------------------------------------------
// Reports.

const MAX_LISTED = 20
const megabytes = (bytes) => `${Math.round((bytes / MB) * 10) / 10} MB`

function describe(f) {
  const where = f.line ? `${f.file}:${f.line}` : f.file
  return `  ${where}  ${f.name} [${f.rule}]${f.preview ? `  ${f.preview}` : ''}`
}

/** What each report starts with and what it tells the person to do. */
const REPORT_TEXT = {
  staged: {
    holds: 'the staged changes add',
    action:
      'Take each secret out of its file and stage the file again (`git add <file>`), or unstage the file (`git restore --staged <file>`). Env files stay out of git; secrets live in a gitignored env file or the hosting provider settings (.claude/rules/security.md).',
  },
  merge: {
    holds: 'the merge adds',
    action:
      'The merge itself added these (a conflict resolution, an edit made during the merge, an env file no parent had): take each secret out, stage the file again (`git add <file>`) and conclude the merge with `git commit`.',
  },
  message: { holds: 'the commit message holds', action: 'Take it out of the message and commit again.' },
}

/**
 * The refusal: where, which rule, a four-character preview, and what to do.
 * @param {Finding[]} findings
 * @param {{ message?: boolean, merge?: boolean }} [options]  `message`: the findings are in the
 *   commit message; `merge`: in what a merge adds
 */
export function formatReport(findings, { message = false, merge = false } = {}) {
  const text = REPORT_TEXT[message ? 'message' : merge ? 'merge' : 'staged']
  const listed = findings.slice(0, MAX_LISTED).map(describe)
  if (findings.length > MAX_LISTED) listed.push(`  … and ${findings.length - MAX_LISTED} more`)
  const count = findings.length === 1 ? 'a likely secret' : `${findings.length} likely secrets`
  return [
    `secret-scan: commit refused: ${text.holds} ${count}:`,
    ...listed,
    text.action,
    'If a secret was ever pushed or shared, rotate it: taking it out of the commit is not enough.',
    `A false positive: add a \`${ALLOW_MARK}\` comment on that line (for an env file, a \`# ${ALLOW_MARK}\` line in it), stage it and commit again. Don't skip the hook with --no-verify.`,
  ].join('\n')
}

/** The refusal for a diff or message over the cap: never half scanned, and the way forward. */
function tooBigReport(maxBytes, { message = false, merge = false, afterFindings = false } = {}) {
  const what = message ? 'the commit message file' : merge ? "the merge's diff" : 'the staged diff'
  return [
    `secret-scan: ${afterFindings ? 'also, ' : 'commit refused: '}${what} is over ${megabytes(maxBytes)}, more than the scan reads, and a scan of only its start could pass a secret in the rest.`,
    ...(message ? [] : ['Check that no generated file, dump or build output is staged by mistake (`git diff --cached --stat`).']),
    'If the size is right, commit again with a higher cap: `SECRET_SCAN_MAX_MB=<n> git commit …` (PowerShell: `$env:SECRET_SCAN_MAX_MB=<n>; git commit …`). `node .claude/scripts/secret-scan.mjs --staged --max-mb <n>` scans it by hand.',
  ].join('\n')
}

// ---------------------------------------------------------------------------------------------
// CLI.

const USAGE = [
  'usage: secret-scan.mjs [--staged] [--max-mb <n>]                                 scan the staged changes (the default)',
  '       secret-scan.mjs --message-file <path> [--message-only] [--max-mb <n>]     scan the staged changes and a commit message file',
  '  The staged scan reads the index (GIT_INDEX_FILE in a hook); while a merge is being committed',
  '  (MERGE_HEAD), only what the merge adds itself. commit-msg runs the second form: one scan per commit.',
  '  --message-only: the message file alone',
  '  --max-mb <n> (or SECRET_SCAN_MAX_MB=<n>): read up to n MB, default 2; past it the commit is refused',
  '  exit 0: clean, 1: a likely secret or over the cap, 2: could not scan',
].join('\n')

/** The arguments as options, or `{ error }` for one the CLI doesn't know. */
function parseArgs(argv) {
  const opts = { messageFile: null, messageOnly: false, maxMb: undefined, help: false }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    const eq = arg.startsWith('--') ? arg.indexOf('=') : -1
    const name = eq === -1 ? arg : arg.slice(0, eq)
    const value = () => (eq === -1 ? argv[++i] : arg.slice(eq + 1))
    if (name === '--staged') continue
    else if (name === '--message-file') opts.messageFile = value() ?? ''
    else if (name === '--message-only') opts.messageOnly = true
    else if (name === '--max-mb') opts.maxMb = value() ?? ''
    else if (name === '-h' || name === '--help') opts.help = true
    else return { error: `unknown argument ${arg}` }
  }
  if (opts.messageFile === '') return { error: '--message-file takes a path' }
  if (opts.messageOnly && opts.messageFile === null) return { error: '--message-only goes with --message-file <path>' }
  return opts
}

/**
 * The cap in bytes: `--max-mb`, else SECRET_SCAN_MAX_MB, else the default. Null when the value
 * is not a positive number (the caller refuses rather than guess).
 */
export function maxBytesFrom(flag, env = process.env) {
  const raw = flag ?? (String(env.SECRET_SCAN_MAX_MB ?? '').trim() || undefined)
  if (raw === undefined) return DEFAULT_MAX_MB * MB
  const mb = Number(raw)
  return Number.isFinite(mb) && mb > 0 ? Math.round(mb * MB) : null
}

/**
 * The CLI without its process: what it prints and the exit code.
 * @param {string[]} argv
 * @param {{ cwd?: string, env?: NodeJS.ProcessEnv }} [options]
 * @returns {{ code: 0 | 1 | 2, stdout?: string, stderr?: string }}
 */
export function run(argv, { cwd = process.cwd(), env = process.env } = {}) {
  const opts = parseArgs(argv)
  if (opts.error) return { code: 2, stderr: `secret-scan: ${opts.error}\n${USAGE}` }
  if (opts.help) return { code: 0, stdout: USAGE }
  const maxBytes = maxBytesFrom(opts.maxMb, env)
  if (maxBytes === null) return { code: 2, stderr: 'secret-scan: the cap takes a positive number of megabytes (--max-mb <n>, SECRET_SCAN_MAX_MB=<n>).' }

  const scans = []
  if (!opts.messageOnly) {
    const staged = scanStaged({ cwd, env, maxBytes })
    scans.push({ what: staged.merge ? "the merge's changes" : 'the staged changes', ...staged })
  }
  if (opts.messageFile !== null) scans.push({ what: 'the commit message', message: true, ...scanMessageFile(resolve(cwd, opts.messageFile), { maxBytes }) })
  const failed = scans.find((s) => s.error)
  if (failed) return { code: 2, stderr: `secret-scan: could not scan ${failed.what}: ${failed.error}` }
  const reports = []
  for (const s of scans) {
    const kind = { message: Boolean(s.message), merge: Boolean(s.merge) }
    if (s.findings.length) reports.push(formatReport(s.findings, kind))
    if (s.tooBig) reports.push(tooBigReport(maxBytes, { ...kind, afterFindings: reports.length > 0 }))
  }
  return reports.length ? { code: 1, stderr: reports.join('\n\n') } : { code: 0 }
}
