// Tests for the commit secret scan: every rule both ways, the allowlist, the diff
// parser (UTF-16 too), the env-file rule and the merge rules, the report's redaction, the CLI
// (size cap, message files, merges, errors), the guards that keep agents from skipping the
// hooks, a sweep of every tracked file, and end-to-end commits and merges
// through the real hooks in .githooks/ on throwaway repositories.
//   node --test .claude/scripts/secret-scan.test.mjs     (or: node --test .claude/scripts/)
//
// No fixture is written out as a literal: each one is assembled at run time, so this file
// passes its own scan (a test checks that).
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, dirname, join, posix } from 'node:path'
import { after, describe, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { decide, gitCommands } from './guards.mjs'
import { addedInEvery, decodeText, envFileFindings, formatReport, maxBytesFrom, messageText, parseChanges, parseDiff, parseRenames, run, scanDiff, scanStaged, scanText, textEncoding } from './secret-scan-core.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..', '..')
const MB = 1048576

// ---------------------------------------------------------------------------------------------
// Fixture builders.

const ALNUM = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
const B64URL = `${ALNUM}-_`
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
const HEX = '0123456789abcdef'

/** A deterministic random-looking string over `alphabet`. */
function noise(n, seed = 7, alphabet = ALNUM) {
  let x = seed
  let s = ''
  for (let i = 0; i < n; i++) {
    x = (x * 1103515245 + 12345) % 2147483648
    s += alphabet[(x >>> 7) % alphabet.length]
  }
  return s
}

const b64url = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const jwt = (payload) => [b64url({ alg: 'HS256', typ: 'JWT' }), b64url(payload), noise(43, 11)].join('.')
const pemHeader = (kind = 'PRIVATE') => ['-----BEGIN', `${kind} KEY-----`].join(' ')

const F = {
  ghp: () => ['gh', 'p_', noise(36)].join(''),
  githubPat: () => ['github', '_pat_', noise(22, 3), '_', noise(59, 5)].join(''),
  sbSecret: () => ['sb', '_secret_', noise(32)].join(''),
  aws: () => ['AK', 'IA', noise(16, 9, UPPER)].join(''),
  stripe: (kind = 'sk') => [kind, '_live_', noise(24)].join(''),
  resend: () => ['re', '_', noise(8, 13), '_', noise(24, 17)].join(''),
  slack: () => ['xo', 'xb-', '123456789012-', '1234567890123-', noise(24)].join(''),
  google: () => ['AI', 'za', noise(35)].join(''),
  discordHook: () => ['https://discord.com/api/', 'webhooks/', '123456789012345678/', noise(68)].join(''),
  slackHook: () => ['https://hooks.slack.com/', 'services/', 'T', noise(8, 3, UPPER), '/B', noise(8, 5, UPPER), '/', noise(24)].join(''),
  ecJwk: () => ({ kty: 'EC', crv: 'P-256', x: noise(43, 19), y: noise(43, 23), d: noise(43, 29) }),
  sbp: (version = '') => ['sb', 'p_', version, noise(40, 43, HEX)].join(''),
  dbUrl: (user, password, host = 'db.abcdefghijklmnopqrst.supabase.co:5432/postgres') => ['postgres', `ql://${user}:${password}@${host}`].join(''),
  // The rules added with the git hooks.
  anthropic: (kind = 'api03') => ['sk-', 'ant-', kind, '-', noise(93, 59, B64URL), 'AA'].join(''),
  npm: (n = 36) => ['np', 'm_', noise(n, 61)].join(''),
  openaiProject: () => ['sk-', 'proj-', noise(156, 67, B64URL)].join(''),
  openaiLegacy: () => ['sk-', noise(20, 71), 'T3Blbk', 'FJ', noise(20, 73)].join(''),
  gitlab: (n = 20) => ['gl', 'pat-', noise(n, 79, B64URL)].join(''),
  huggingface: () => ['h', 'f_', noise(34, 83, LETTERS)].join(''),
  sendgrid: (first = 22) => ['S', 'G.', noise(first, 89, B64URL), '.', noise(43, 97, B64URL)].join(''),
  shopify: (kind = 'at', n = 32) => ['shp', kind, '_', noise(n, 101, HEX)].join(''),
  digitalocean: (kind = 'p', n = 64) => ['do', kind, '_v1_', noise(n, 103, HEX)].join(''),
}

const rules = (findings) => findings.map((f) => f.rule)
const flagged = (file, text) => rules(scanText(file, text))

/** A `git diff -U0` section that adds `lines` to `path` as a new file. */
function newFileDiff(path, lines) {
  const body = lines.length ? [`--- /dev/null`, `+++ b/${path}`, `@@ -0,0 +1,${lines.length} @@`, ...lines.map((l) => `+${l}`)] : []
  return [`diff --git a/${path} b/${path}`, 'new file mode 100644', 'index 0000000..1111111', ...body].join('\n')
}

/** What `git diff --text -U0` prints for a new file of raw `bytes`: one line per 0x0A byte. */
function newFileDiffBytes(path, bytes) {
  const lines = []
  let start = 0
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] !== 10) continue
    lines.push(bytes.subarray(start, i))
    start = i + 1
  }
  if (start < bytes.length) lines.push(bytes.subarray(start))
  const head = Buffer.from([`diff --git a/${path} b/${path}`, 'new file mode 100644', '--- /dev/null', `+++ b/${path}`, `@@ -0,0 +1,${lines.length} @@`, ''].join('\n'))
  return Buffer.concat([head, ...lines.flatMap((l) => [Buffer.from('+'), l, Buffer.from('\n')])])
}

/** A `git diff --raw --numstat -z` listing of `[status, path, binary]` entries. */
function listing(entries) {
  const raw = entries.map(([status, path]) => `:100644 100644 ${'1'.repeat(40)} ${'2'.repeat(40)} ${status}\0${path}\0`)
  const numstat = entries.map(([, path, binary]) => `${binary ? '-\t-' : '1\t0'}\t${path}\0`)
  return [...raw, ...numstat].join('')
}

// Text as PowerShell 5.1's `>` writes it (UTF-16LE with a byte order mark), and big-endian.
const utf16le = (text) => Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(text, 'utf16le')])
const utf16be = (text) => Buffer.concat([Buffer.from([0xfe, 0xff]), Buffer.from(text, 'utf16le').swap16()])

// ---------------------------------------------------------------------------------------------
// Throwaway repositories, isolated from the user's git config and from a git that runs us.

const scratch = mkdtempSync(join(tmpdir(), 'ss-'))
after(() => rmSync(scratch, { recursive: true, force: true }))

/** The environment for git in the throwaway repositories: no GIT_* from outside, no global or system config. */
function isolatedEnv() {
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(?:GIT_|SECRET_SCAN_)/i.test(k)))
  const config = join(scratch, 'empty-gitconfig')
  writeFileSync(config, '')
  return { ...env, GIT_CONFIG_GLOBAL: config, GIT_CONFIG_NOSYSTEM: '1' }
}
const ENV = isolatedEnv()

const gitWith = (cwd, args, env = {}) => spawnSync('git', args, { cwd, env: { ...ENV, ...env }, encoding: 'utf8' })
const git = (cwd, ...args) => gitWith(cwd, args)
let repos = 0

/** A fresh repository with a committer, under the scratch directory (its name holds a space). */
function newRepo() {
  const repo = join(scratch, `r ${++repos}`)
  mkdirSync(repo)
  git(repo, 'init', '-q', '-b', 'main')
  // Without the system config, Git for Windows forgets core.longpaths: deep temp dirs pass 260 characters.
  git(repo, 'config', 'core.longpaths', 'true')
  git(repo, 'config', 'user.name', 'Secret Scan Test')
  git(repo, 'config', 'user.email', 'test@example.invalid')
  return repo
}

const HOOKS = ['pre-commit', 'pre-merge-commit', 'commit-msg']

/**
 * A repository with this repo's hooks in its own .git/hooks and the scanner at its path (kept
 * out of the commits). `scanner` replaces the scanner's CLI; `hooks` picks the hooks.
 */
function hookedRepo({ scanner, hooks = HOOKS } = {}) {
  const repo = newRepo()
  mkdirSync(join(repo, '.git', 'hooks'), { recursive: true })
  for (const hook of hooks) {
    copyFileSync(join(ROOT, '.githooks', hook), join(repo, '.git', 'hooks', hook))
    chmodSync(join(repo, '.git', 'hooks', hook), 0o755)
  }
  const scripts = join(repo, '.claude', 'scripts')
  mkdirSync(scripts, { recursive: true })
  if (scanner) writeFileSync(join(scripts, 'secret-scan.mjs'), scanner)
  else for (const f of ['secret-scan.mjs', 'secret-scan-core.mjs']) copyFileSync(join(HERE, f), join(scripts, f))
  mkdirSync(join(repo, '.git', 'info'), { recursive: true })
  writeFileSync(join(repo, '.git', 'info', 'exclude'), '.claude/\n')
  return repo
}

const commit = (repo, args, env = {}) => gitWith(repo, ['commit', '-q', ...args], env)
const merge = (repo, args, env = {}) => gitWith(repo, ['merge', '-q', ...args], env)
/** A commit made with the hooks off, as on a branch made elsewhere (before the hooks, or by a person). */
const commitUnscanned = (repo, message) => gitWith(repo, ['commit', '-q', '--no-verify', '-m', message])
const commits = (repo) => Number(git(repo, 'rev-list', '--count', '--all').stdout.trim() || 0)
const parentsOf = (repo, rev = 'HEAD') => git(repo, 'rev-list', '--parents', '-n', '1', rev).stdout.trim().split(' ').length - 1
function write(repo, path, content) {
  mkdirSync(dirname(join(repo, path)), { recursive: true })
  writeFileSync(join(repo, path), content)
}

// git with a PATH that keeps git (and the sh it runs hooks with) but not node.
const pathKey = Object.keys(ENV).find((k) => k.toUpperCase() === 'PATH')
const pathWithoutNode = (ENV[pathKey] || '')
  .split(delimiter)
  .filter((d) => !['node', 'node.exe'].some((n) => existsSync(join(d, n))))
  .join(delimiter)
const gitRunsWithoutNode = spawnSync('git', ['--version'], { env: { ...ENV, [pathKey]: pathWithoutNode } }).status === 0

// ---------------------------------------------------------------------------------------------

describe('rules', () => {
  test('PEM private key: header with a base64 body', () => {
    const body = noise(64, 31)
    assert.deepEqual(flagged('key.pem', [pemHeader(), body, body, '-----END PRIVATE KEY-----'].join('\n')), ['private-key'])
    assert.deepEqual(flagged('sa.json', `  "private_key": "${pemHeader()}\\n${body}\\n",`), ['private-key'])
    assert.deepEqual(flagged('id', [['-----BEGIN', 'OPENSSH PRIVATE KEY-----'].join(' '), body].join('\n')), ['private-key'])
  })

  test('PEM: a header alone (docs) or a public key passes', () => {
    assert.deepEqual(flagged('docs/x.md', [pemHeader(), '...', '-----END PRIVATE KEY-----'].join('\n')), [])
    assert.deepEqual(flagged('pub.pem', [pemHeader('PUBLIC'), noise(64)].join('\n')), [])
  })

  test('Supabase secret key', () => {
    assert.deepEqual(flagged('a.ts', `const key = '${F.sbSecret()}'`), ['supabase-secret-key'])
    assert.deepEqual(flagged('a.md', 'the `sb_secret_...` key stays server-side'), [])
    assert.deepEqual(flagged('a.ts', `const key = '${['sb', '_publishable_', noise(32)].join('')}'`), [])
  })

  test('JWT: service_role is flagged, anon and user sessions are not', () => {
    assert.deepEqual(flagged('a.ts', `const k = '${jwt({ iss: 'supabase', role: 'service_role', exp: 2000000000 })}'`), ['supabase-service-jwt'])
    assert.deepEqual(flagged('a.ts', `const k = '${jwt({ iss: 'supabase', role: 'anon', exp: 2000000000 })}'`), [])
    assert.deepEqual(flagged('a.ts', `const k = '${jwt({ sub: 'u1', role: 'authenticated' })}'`), [])
    assert.deepEqual(flagged('a.ts', `const k = 'eyJhbGciOi.eyJzdWIiOi.notvalidjson'`), [])
  })

  test('private and symmetric JWKs, on one line or pretty-printed', () => {
    assert.deepEqual(flagged('a.json', JSON.stringify(F.ecJwk())), ['private-jwk'])
    const pretty = scanText('a.json', JSON.stringify(F.ecJwk(), null, 2))
    assert.deepEqual(rules(pretty), ['private-jwk'])
    assert.equal(pretty[0].line, 6) // the "d" member
    assert.deepEqual(flagged('.env.example', `KEY='${JSON.stringify({ kty: 'oct', k: noise(43), alg: 'HS256' })}'`), ['private-jwk'])
    // Escaped inside a JSON string.
    assert.deepEqual(flagged('a.json', JSON.stringify({ env: JSON.stringify(F.ecJwk()) })), ['private-jwk'])
  })

  test('JWK: public keys and placeholders pass', () => {
    const { d, ...publicJwk } = F.ecJwk()
    assert.ok(d)
    assert.deepEqual(flagged('a.json', JSON.stringify(publicJwk)), [])
    // The line .env.example ships.
    assert.deepEqual(flagged('.env.example', `API_JWT_SIGNING_KEY='{"kty":"oct","k":"<base64url of the local JWT secret>","alg":"HS256"}'`), [])
  })

  test('GitHub tokens', () => {
    assert.deepEqual(flagged('a.sh', `export GH_TOKEN=${F.ghp()}`), ['github-token'])
    assert.deepEqual(flagged('a.sh', `token: ${F.githubPat()}`), ['github-token'])
    assert.deepEqual(flagged('a.sh', `token: ${['gh', 'p_', 'x'.repeat(36)].join('')}`), [])
    assert.deepEqual(flagged('a.md', 'a token like `ghp_…`'), [])
  })

  test('AWS access key id', () => {
    assert.deepEqual(flagged('a.ini', `aws_access_key_id = ${F.aws()}`), ['aws-access-key'])
    assert.deepEqual(flagged('a.ini', `aws_access_key_id = ${['AK', 'IAIOSFODNN7', 'EXAMPLE'].join('')}`), [])
  })

  test('Stripe live keys, not test keys', () => {
    assert.deepEqual(flagged('a.ts', `'${F.stripe('sk')}'`), ['stripe-live-key'])
    assert.deepEqual(flagged('a.ts', `'${F.stripe('rk')}'`), ['stripe-live-key'])
    assert.deepEqual(flagged('a.ts', `'${['sk', '_test_', noise(24)].join('')}'`), [])
  })

  test('Resend API key, not identifiers or placeholders', () => {
    assert.deepEqual(flagged('a.ts', `const key = '${F.resend()}'`), ['resend-api-key'])
    assert.deepEqual(flagged('a.md', 'RESEND_API_KEY=re_123456789'), [])
    assert.deepEqual(flagged('a.ts', 'function re_render_component_list_items_now() {}'), [])
    assert.deepEqual(flagged('a.ts', `const id = 're_abcdefgh_${'abcdefghijklmnopqrstuvwx'}'`), [])
  })

  test('Slack token and webhook, Discord webhook', () => {
    assert.deepEqual(flagged('a.ts', `'${F.slack()}'`), ['slack-token'])
    assert.deepEqual(flagged('a.md', 'SLACK_TOKEN=xoxb-your-token'), [])
    assert.deepEqual(flagged('a.ts', `'${F.slackHook()}'`), ['slack-webhook'])
    assert.deepEqual(flagged('a.ts', `'${F.discordHook()}'`), ['discord-webhook'])
    assert.deepEqual(flagged('docs/webhooks.md', 'https://discord.com/api/webhooks/<id>/<token>'), [])
  })

  test('Google API key', () => {
    assert.deepEqual(flagged('a.ts', `key=${F.google()}`), ['google-api-key'])
    assert.deepEqual(flagged('a.ts', `key=${['AI', 'za', 'short'].join('')}`), [])
  })

  test('Supabase personal access token, not fillers', () => {
    assert.deepEqual(flagged('a.sh', `export SUPABASE_ACCESS_TOKEN=${F.sbp()}`), ['supabase-access-token'])
    assert.deepEqual(flagged('a.json', `"token": "${F.sbp('v0_')}"`), ['supabase-access-token'])
    assert.deepEqual(flagged('a.md', 'a token like `sbp_…` from the dashboard'), [])
    assert.deepEqual(flagged('a.md', `SUPABASE_ACCESS_TOKEN=sbp_${'0'.repeat(40)}`), [])
    assert.deepEqual(flagged('a.md', `SUPABASE_ACCESS_TOKEN=sbp_${'x'.repeat(40)}`), [])
  })

  test('database URLs with a password, in any file', () => {
    const password = noise(24, 47)
    assert.deepEqual(flagged('docs/deploy.md', F.dbUrl('postgres', password)), ['database-url-password'])
    assert.deepEqual(flagged('scripts/x.ts', `const db = '${F.dbUrl('postgres.abcdefghijklmnopqrst', password, 'aws-0-eu-central-1.pooler.supabase.com:6543/postgres')}'`), ['database-url-password'])
    assert.deepEqual(flagged('.env.local', `DATABASE_URL=${['postgres', '+asyncpg://app:', password, '@10.0.0.5/app'].join('')}`), ['database-url-password'])
    const [finding] = scanText('a.md', F.dbUrl('app', password))
    assert.equal(finding.preview, 'post…') // never the password
  })

  test('database URLs: the local default, placeholders and references pass', () => {
    for (const line of [
      'postgresql://postgres:postgres@127.0.0.1:55422/postgres', // README.md, the local stack
      'postgresql://supabase_admin:postgres@127.0.0.1:55422/postgres',
      'postgresql://postgres:[YOUR-PASSWORD]@db.<project-ref>.supabase.co:5432/postgres',
      'postgres://user:password@localhost:5432/app',
      'postgres://user:your-password@localhost/app',
      'postgres://user:<password>@localhost/app',
      'postgres://app:${PGPASSWORD}@db:5432/app',
      'postgres://app:$PGPASSWORD@db:5432/app',
      'DATABASE_URL=postgres://app:%DB_PASSWORD%@db/app',
      'const url = `postgres://${user}:${encodeURIComponent(password)}@${host}/app`',
      'postgres://user@localhost/app',
      'postgres://user:@localhost/app',
      'postgres://localhost:5432/app?user=me@corp',
    ])
      assert.deepEqual(flagged('docs/x.md', line), [], line)
  })

  test('env assignments: only in env files, never placeholders', () => {
    const line = `RESEND_API_KEY=${noise(30, 41)}`
    assert.deepEqual(flagged('.env.example', line), ['env-secret'])
    assert.deepEqual(flagged('supabase/functions/prod.env', `export SMTP_PASSWORD="${noise(20)}"`), ['env-secret'])
    assert.deepEqual(flagged('src/config.ts', line), [])
    assert.deepEqual(flagged('.env.example', 'RESEND_API_KEY=your-resend-api-key'), [])
    assert.deepEqual(flagged('.env.example', `VITE_SUPABASE_ANON_KEY=${noise(40)}`), [])
    assert.deepEqual(flagged('.env.example', 'OAUTH_TOKEN_URL=https://auth.example.local/oauth/token'), [])
    assert.deepEqual(flagged('.env.example', 'API_TOKEN=${OTHER_TOKEN_FROM_ENV}'), [])
  })
})

describe('rules added with the git hooks', () => {
  test('Anthropic API, Admin API and OAuth keys', () => {
    assert.deepEqual(flagged('a.sh', `export ANTHROPIC_API_KEY=${F.anthropic()}`), ['anthropic-api-key'])
    assert.deepEqual(flagged('a.sh', `ADMIN=${F.anthropic('admin01')}`), ['anthropic-api-key'])
    assert.deepEqual(flagged('a.sh', `CLAUDE_CODE_OAUTH_TOKEN=${F.anthropic('oat01')}`), ['anthropic-api-key'])
    assert.deepEqual(flagged('a.md', 'ANTHROPIC_API_KEY=sk-ant-api03-...'), [])
    assert.deepEqual(flagged('a.ts', `'${['sk-', 'ant-', 'api03-', noise(60, 59, B64URL)].join('')}'`), []) // too short
    assert.deepEqual(flagged('a.ts', `'${['sk-', 'ant-', 'foo01-', noise(95, 59, B64URL)].join('')}'`), [])
  })

  test('OpenAI project keys and legacy keys with the T3BlbkFJ marker', () => {
    assert.deepEqual(flagged('a.py', `OPENAI_API_KEY = "${F.openaiProject()}"`), ['openai-api-key'])
    assert.deepEqual(flagged('a.py', `key = "${F.openaiLegacy()}"`), ['openai-api-key'])
    // A kebab-case name after the prefix, a 48-character run without the marker, a placeholder.
    assert.deepEqual(flagged('a.css', `.${['sk-', 'proj-', 'dashboard-card-header-title-wide-layout'].join('')} {}`), [])
    assert.deepEqual(flagged('a.ts', `'${['sk-', noise(48, 71)].join('')}'`), [])
    assert.deepEqual(flagged('a.md', 'OPENAI_API_KEY=sk-proj-...'), [])
  })

  test('npm tokens, not npm_config variables', () => {
    assert.deepEqual(flagged('.npmrc', `//registry.npmjs.org/:_authToken=${F.npm()}`), ['npm-token'])
    assert.deepEqual(flagged('a.sh', 'echo $npm_config_cache $npm_package_version'), [])
    assert.deepEqual(flagged('a.sh', `${F.npm(35)}`), [])
    assert.deepEqual(flagged('a.sh', `${F.npm(37)}`), [])
  })

  test('GitLab personal access tokens, legacy and routable', () => {
    assert.deepEqual(flagged('a.sh', `GITLAB_TOKEN=${F.gitlab()}`), ['gitlab-token'])
    assert.deepEqual(flagged('a.sh', `GITLAB_TOKEN=${F.gitlab(27)}.01.${noise(9, 3, HEX)}`), ['gitlab-token'])
    assert.deepEqual(flagged('a.md', `GITLAB_TOKEN=${['gl', 'pat-', 'x'.repeat(20)].join('')}`), [])
    assert.deepEqual(flagged('a.sh', `GITLAB_TOKEN=${F.gitlab(19)}`), [])
  })

  test('Hugging Face tokens, not camelCase names', () => {
    assert.deepEqual(flagged('a.py', `HF_TOKEN = "${F.huggingface()}"`), ['huggingface-token'])
    assert.deepEqual(flagged('a.py', `def ${['h', 'f_', 'downloadModelWeightsFromRepository'].join('')}(): pass`), [])
    assert.deepEqual(flagged('a.py', `x = "${['h', 'f_', noise(33, 83, LETTERS)].join('')}"`), [])
  })

  test('SendGrid API keys', () => {
    assert.deepEqual(flagged('a.ts', `'${F.sendgrid()}'`), ['sendgrid-api-key'])
    assert.deepEqual(flagged('a.ts', `'${F.sendgrid(21)}'`), [])
    assert.deepEqual(flagged('a.md', 'SENDGRID_API_KEY=SG.xxxx.yyyy'), [])
  })

  test('Shopify tokens, not hex fillers', () => {
    for (const kind of ['at', 'ca', 'pa', 'ss']) assert.deepEqual(flagged('a.ts', `'${F.shopify(kind)}'`), ['shopify-token'], kind)
    assert.deepEqual(flagged('a.ts', `'${['shp', 'at_', '0'.repeat(32)].join('')}'`), [])
    assert.deepEqual(flagged('a.ts', `'${F.shopify('at', 31)}'`), [])
    assert.deepEqual(flagged('a.ts', `'${F.shopify('xx')}'`), [])
  })

  test('DigitalOcean tokens', () => {
    for (const kind of ['p', 'o', 'r']) assert.deepEqual(flagged('a.sh', `DO_TOKEN=${F.digitalocean(kind)}`), ['digitalocean-token'], kind)
    assert.deepEqual(flagged('a.sh', `DO_TOKEN=${F.digitalocean('p', 63)}`), [])
    assert.deepEqual(flagged('a.sh', `DO_TOKEN=${['do', 'p_v1_', '0'.repeat(64)].join('')}`), [])
  })
})

describe('allowlist', () => {
  test('a `secret-scan: allow` comment lifts the line, only that line', () => {
    assert.deepEqual(flagged('a.ts', `const k = '${F.ghp()}' // secret-scan: allow`), [])
    assert.deepEqual(flagged('a.ts', `const k = '${F.ghp()}'\nconst j = '${F.ghp()}' // secret-scan: allow`), ['github-token'])
    assert.deepEqual(flagged('a.ts', `const k = '${F.npm()}' // secret-scan: allow`), [])
  })

  test('placeholders and the local database URL', () => {
    assert.deepEqual(flagged('a.md', `token: ${['np', 'm_', 'your_token_'].join('')}${'a'.repeat(25)}`), [])
    assert.deepEqual(flagged('README.md', 'psql postgresql://postgres:postgres@127.0.0.1:55422/postgres'), [])
  })

  test("the scanner's own files pass their scan", () => {
    const own = [
      '.claude/scripts/secret-scan.mjs',
      '.claude/scripts/secret-scan-core.mjs',
      '.claude/scripts/secret-scan.test.mjs',
      '.claude/scripts/guards.mjs',
      '.githooks/pre-commit',
      '.githooks/pre-merge-commit',
      '.githooks/commit-msg',
    ]
    for (const f of own) assert.deepEqual(scanText(f, readFileSync(join(ROOT, f), 'utf8')), [], f)
  })
})

describe('diffs and changed files', () => {
  test('line numbers follow the hunks; removed lines are ignored', () => {
    const diff = [
      'diff --git a/src/a.ts b/src/a.ts',
      'index 1111111..2222222 100644',
      '--- a/src/a.ts',
      '+++ b/src/a.ts',
      '@@ -3 +3 @@',
      `-const old = '${F.ghp()}'`,
      '+const fresh = 1',
      '@@ -10,0 +11,2 @@',
      '+// two',
      `+const k = '${F.stripe()}'`,
    ].join('\n')
    const [file] = parseDiff(diff)
    assert.deepEqual(
      file.added.map((l) => l.line),
      [3, 11, 12],
    )
    assert.deepEqual(
      scanDiff(diff).map((f) => [f.file, f.line, f.rule]),
      [['src/a.ts', 12, 'stripe-live-key']],
    )
  })

  test('parseChanges: the status, the blob in the index and git\'s binary mark, per path', () => {
    const changes = parseChanges(listing([['A', 'dir/new file.txt'], ['M', '.env', true], ['D', 'gone.txt']]))
    assert.deepEqual([...changes.keys()], ['dir/new file.txt', '.env', 'gone.txt'])
    assert.deepEqual(changes.get('.env'), { status: 'M', blob: '2'.repeat(40), binary: true })
    assert.equal(changes.get('dir/new file.txt').binary, false)
  })

  test('parseRenames: per moved file its old path; only equal blob ids make a move unchanged, whatever the score says', () => {
    const [a, b, none] = ['a'.repeat(40), 'b'.repeat(40), '0'.repeat(40)]
    /** A `git diff --raw -z -M --no-abbrev` record. */
    const raw = (status, from, to, ...paths) => `:100644 100644 ${from} ${to} ${status}\0${paths.join('\0')}\0`
    const renames = parseRenames(
      [
        raw('M', a, b, 'a.txt'),
        raw('R100', a, a, 'old dir/x.txt', 'new dir/x.txt'), // an exact move
        raw('R100', a, b, 'old.js', 'new.js'), // an edit git's line hashes can't see (a collision)
        raw('A', none, b, 'b.txt'),
        raw('R087', a, b, 'c.txt', 'd.txt'),
        raw('C075', a, b, 'f.txt', 'g.txt'), // a copy holds two paths too
        raw('D', a, none, 'e.txt'),
      ].join(''),
    )
    assert.deepEqual(
      [...renames],
      [
        ['new dir/x.txt', { from: 'old dir/x.txt', unchanged: true }],
        ['new.js', { from: 'old.js', unchanged: false }],
        ['d.txt', { from: 'c.txt', unchanged: false }],
      ],
    )
    assert.equal(parseRenames('').size, 0)
  })

  test('the env-file rule reads the changed files: env files are refused, templates and deletions are not', () => {
    const refused = (entries, waived) => envFileFindings([parseChanges(listing(entries))], waived).map((f) => f.file)
    assert.deepEqual(refused([['A', '.env.local']]), ['.env.local'])
    assert.deepEqual(refused([['M', '.env']]), ['.env'])
    assert.deepEqual(refused([['A', 'apps/web/.env.production.local']]), ['apps/web/.env.production.local'])
    assert.deepEqual(refused([['A', '.env', true]]), ['.env']) // binary to git (UTF-16): refused all the same
    assert.deepEqual(refused([['A', '.env.example'], ['A', 'prod.env.sample']]), [])
    assert.deepEqual(refused([['D', '.env']]), [])
    assert.deepEqual(refused([['A', '.env']], () => true), []) // a `secret-scan: allow` line in the staged file
  })

  test('in a merge, the env-file rule counts only an env file no parent had', () => {
    const lists = (...perBase) => perBase.map((entries) => parseChanges(listing(entries)))
    const refused = (...perBase) => envFileFindings(lists(...perBase)).map((f) => f.file)
    assert.deepEqual(refused([['A', '.env.local']], []), []) // the merged branch has it as is
    assert.deepEqual(refused([['A', '.env.local']], [['M', '.env.local']]), []) // the branch had it, changed
    assert.deepEqual(refused([['A', '.env.local']], [['A', '.env.local']]), ['.env.local']) // new to both
    assert.deepEqual(refused([['A', '.env.local']], [['A', '.env.local']], [['A', '.env.local']]), ['.env.local']) // octopus
  })

  test('a merge adds only the lines added against every parent, an octopus too', () => {
    const file = (path, lines) => ({ path, added: lines.map((line) => ({ line, text: `line ${line}` })) })
    assert.deepEqual(addedInEvery([[file('a', [1, 2, 3]), file('b', [1])], [file('a', [2, 3, 9])], [file('a', [3, 2])]]), [file('a', [2, 3])])
    assert.deepEqual(addedInEvery([[file('a', [1]), file('b', [4])]]), [file('a', [1]), file('b', [4])]) // one base: all
    assert.deepEqual(addedInEvery([]), [])
  })

  test('lockfiles are skipped; a "Binary files differ" section adds no lines', () => {
    assert.deepEqual(scanDiff(newFileDiff('package-lock.json', [`"x": "${F.ghp()}"`])), [])
    const binary = ['diff --git a/logo.png b/logo.png', 'new file mode 100644', 'index 0000000..1111111', 'Binary files /dev/null and b/logo.png differ'].join('\n')
    assert.deepEqual(scanDiff(binary), [])
  })

  test('quoted paths are unquoted, UTF-8 ones too', () => {
    const diff = ['diff --git "a/dir/we\\"ird.txt" "b/dir/we\\"ird.txt"', 'new file mode 100644', '--- /dev/null', '+++ "b/dir/we\\"ird.txt"', '@@ -0,0 +1 @@', `+${F.ghp()}`].join('\n')
    assert.deepEqual(
      scanDiff(diff).map((f) => f.file),
      ['dir/we"ird.txt'],
    )
    assert.deepEqual(
      scanDiff(newFileDiff('docs/ştiri é.md', [F.ghp()])).map((f) => f.file),
      ['docs/ştiri é.md'],
    )
    // git ends a `+++` path holding a space with a tab.
    const spaced = ['diff --git a/a b.txt b/a b.txt', 'new file mode 100644', '--- /dev/null', '+++ b/a b.txt\t', '@@ -0,0 +1 @@', `+${F.ghp()}`].join('\n')
    assert.deepEqual(
      scanDiff(spaced).map((f) => `${f.file}:${f.line}`),
      ['a b.txt:1'],
    )
  })

  test('UTF-16 lines: little- and big-endian, CRLF, the stray byte of each split newline', () => {
    const text = `a\r\n${F.ghp()}\r\nlast`
    for (const [name, bytes, encoding] of [
      ['le.txt', utf16le(text), 'utf16le'],
      ['be.txt', utf16be(text), 'utf16be'],
    ]) {
      const [file] = parseDiff(newFileDiffBytes(name, bytes), new Map([[name, encoding]]))
      assert.deepEqual(
        file.added.map((l) => [l.line, l.text]),
        [
          [1, 'a'],
          [2, F.ghp()],
          [3, 'last'],
        ],
        name,
      )
    }
    // Without a named encoding, NULs on half the added bytes read as UTF-16LE.
    assert.deepEqual(
      scanDiff(newFileDiffBytes('x.txt', utf16le(text))).map((f) => [f.line, f.rule]),
      [[2, 'github-token']],
    )
  })

  test('textEncoding: byte order marks, NUL-interleaved ASCII, -diff text, real binaries', () => {
    assert.equal(textEncoding(utf16le('abc')), 'utf16le')
    assert.equal(textEncoding(utf16be('abc')), 'utf16be')
    assert.equal(textEncoding(Buffer.from('abc def', 'utf16le')), 'utf16le') // no byte order mark
    assert.equal(textEncoding(Buffer.from('abc def', 'utf16le').swap16()), 'utf16be')
    assert.equal(textEncoding(Buffer.from('plain text, a -diff file')), 'utf8')
    assert.equal(textEncoding(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0x0d, 0x49, 0x48, 0, 1, 2, 0])), null)
    assert.equal(decodeText(utf16be('# secret-scan: allow')), '\uFEFF# secret-scan: allow')
    assert.equal(decodeText(utf16le('# secret-scan: allow')), '\uFEFF# secret-scan: allow')
  })
})

describe('report', () => {
  test('names file, line and rule, shows four characters, never the secret', () => {
    const secrets = [F.ghp(), F.anthropic(), F.npm()]
    const envFile = envFileFindings([parseChanges(listing([['A', '.env.local']]))])
    const report = formatReport([...scanText('src/a.ts', secrets.map((s) => `const k = '${s}'`).join('\n')), ...envFile])
    assert.match(report, /^secret-scan: commit refused: the staged changes add 4 likely secrets:/)
    assert.match(report, /src\/a\.ts:1 {2}GitHub token \[github-token\] {2}ghp_…/)
    assert.match(report, /src\/a\.ts:2 {2}Anthropic API key \[anthropic-api-key\] {2}sk-a…/)
    assert.match(report, /\.env\.local {2}env file/)
    assert.match(report, /git restore --staged/)
    assert.match(report, /rotate it/)
    assert.match(report, /secret-scan: allow/)
    for (const s of secrets) assert.ok(!report.includes(s.slice(0, 8)), s.slice(0, 4))
  })

  test('a message report says to edit the message; a merge report, to conclude the merge', () => {
    const report = formatReport(scanText('(commit message)', `fix\n\n${F.ghp()}`), { message: true })
    assert.match(report, /^secret-scan: commit refused: the commit message holds a likely secret:\n {2}\(commit message\):3 /)
    assert.match(report, /out of the message/)
    const merge = formatReport(scanText('a.txt', F.ghp()), { merge: true })
    assert.match(merge, /^secret-scan: commit refused: the merge adds a likely secret:/)
    assert.match(merge, /conclude the merge with `git commit`/)
  })
})

describe('CLI (run)', () => {
  test('options: the cap from --max-mb, else SECRET_SCAN_MAX_MB, else 2 MB; bad values are errors', () => {
    assert.equal(maxBytesFrom(undefined, {}), 2 * MB)
    assert.equal(maxBytesFrom(undefined, { SECRET_SCAN_MAX_MB: '10' }), 10 * MB)
    assert.equal(maxBytesFrom('3', { SECRET_SCAN_MAX_MB: '10' }), 3 * MB)
    assert.equal(maxBytesFrom(undefined, { SECRET_SCAN_MAX_MB: ' ' }), 2 * MB)
    assert.equal(maxBytesFrom('nope', {}), null)
    assert.equal(maxBytesFrom('0', {}), null)
    assert.equal(run(['--max-mb', 'nope']).code, 2)
    assert.equal(run([], { env: { SECRET_SCAN_MAX_MB: '-1' } }).code, 2)
    assert.equal(run(['--bogus']).code, 2)
    assert.equal(run(['--merge']).code, 2) // gone: --message-file is merge-aware by itself
    assert.equal(run(['--message-file']).code, 2)
    assert.match(run(['--message-only']).stderr, /--message-only goes with --message-file <path>/)
    assert.equal(run(['--help']).code, 0)
  })

  test('--message-file --message-only: a key refuses, a clean message passes, the verbose diff is cut off', () => {
    const dir = mkdtempSync(join(scratch, 'msg-'))
    const msg = join(dir, 'COMMIT_EDITMSG')
    const scan = (...args) => run([...args, '--message-only'], { cwd: dir })
    writeFileSync(msg, `fix: a thing\n\ntoken ${F.ghp()}\n`)
    const dirty = scan('--message-file', msg)
    assert.equal(dirty.code, 1)
    assert.match(dirty.stderr, /\(commit message\):3 {2}GitHub token/)

    writeFileSync(msg, 'fix: a thing\n')
    assert.deepEqual(scan('--message-file', msg), { code: 0 })
    assert.equal(scan('--message-file=COMMIT_EDITMSG').code, 0) // relative to the cwd, as git passes it

    // `git commit -v` appends the diff below a scissors line: removing a key must not refuse.
    const scissors = '# ------------------------ >8 ------------------------'
    writeFileSync(msg, `fix: drop a leaked key\n${scissors}\n# Do not modify or remove the line above.\ndiff --git a/a b/a\n-${F.ghp()}\n`)
    assert.equal(scan('--message-file', msg).code, 0)
    assert.equal(messageText(`a\n${scissors}\nb`), 'a')
  })

  test('--message-file: a missing file is an error, an oversized one a refusal', () => {
    const missing = run(['--message-file', join(scratch, 'no-such-file'), '--message-only'])
    assert.equal(missing.code, 2)
    assert.match(missing.stderr, /could not scan the commit message: cannot read .*no-such-file \(ENOENT\)/)
    const msg = join(mkdtempSync(join(scratch, 'msg-')), 'big')
    writeFileSync(msg, 'x'.repeat(200))
    const big = run(['--message-file', msg, '--message-only', '--max-mb', '0.0001'])
    assert.equal(big.code, 1)
    assert.match(big.stderr, /the commit message file is over/)
  })

  test('--message-file: the staged changes and the message in one run, both reported', () => {
    const repo = newRepo()
    const msg = join(repo, '..', `both-msg-${repos}.txt`)
    write(repo, 'config.ts', `export const key = '${F.stripe()}'\n`)
    git(repo, 'add', 'config.ts')
    writeFileSync(msg, 'fix: clean message\n')
    const staged = run(['--message-file', msg], { cwd: repo, env: ENV })
    assert.equal(staged.code, 1)
    assert.match(staged.stderr, /^secret-scan: commit refused: the staged changes add a likely secret:\n {2}config\.ts:1 {2}Stripe live key/)
    assert.deepEqual(run(['--message-file', msg, '--message-only'], { cwd: repo, env: ENV }), { code: 0 })
    writeFileSync(msg, `fix: ${F.ghp()}\n`)
    const both = run(['--message-file', msg], { cwd: repo, env: ENV })
    assert.match(both.stderr, /the staged changes add a likely secret:[\s\S]*\n\nsecret-scan: commit refused: the commit message holds a likely secret:/)
  })

  test('--staged: what the index adds; env files; lockfiles stay out of the size', () => {
    const repo = newRepo()
    const staged = (env = {}, args = ['--staged']) => run(args, { cwd: repo, env: { ...ENV, ...env } })
    write(repo, 'clean.txt', 'hello\n')
    git(repo, 'add', 'clean.txt')
    assert.deepEqual(staged(), { code: 0 }) // an unborn HEAD is the empty tree
    git(repo, 'commit', '-q', '-m', 'init')

    write(repo, 'config.ts', `export const key = '${F.stripe()}'\n`)
    assert.deepEqual(staged(), { code: 0 }) // not staged yet
    git(repo, 'add', 'config.ts')
    const dirty = staged()
    assert.equal(dirty.code, 1)
    assert.match(dirty.stderr, /config\.ts:1 {2}Stripe live key/)
    git(repo, 'rm', '-q', '--cached', 'config.ts')

    write(repo, '.env.local', 'VITE_X=1\n')
    write(repo, '.env.example', 'VITE_X=\n')
    git(repo, 'add', '-f', '.env.local', '.env.example')
    assert.match(staged().stderr, /^ {2}\.env\.local {2}env file/m)
    git(repo, 'rm', '-q', '--cached', '.env.local')
    assert.equal(staged().code, 0)

    write(repo, 'package-lock.json', `${'{"x": 1}\n'.repeat(400000)}`) // about 3.6 MB
    git(repo, 'add', 'package-lock.json')
    assert.equal(staged().code, 0)
  })

  test('--staged: a renamed file pairs with its old path, so only what changed in it is scanned', () => {
    const repo = newRepo()
    write(repo, 'docs/old name.md', `${Array.from({ length: 20 }, (_, i) => `line ${i}`).join('\n')}\nkey ${F.ghp()} // secret-scan: allow\n`)
    git(repo, 'add', '.')
    git(repo, 'commit', '-q', '-m', 'init')
    git(repo, 'mv', 'docs/old name.md', 'docs/new name.md')
    assert.deepEqual(run(['--staged'], { cwd: repo, env: ENV }), { code: 0 })
    write(repo, 'docs/new name.md', `${readFileSync(join(repo, 'docs/new name.md'), 'utf8')}${F.npm()}\n`)
    git(repo, 'add', '.')
    const edited = run(['--staged'], { cwd: repo, env: ENV })
    assert.match(edited.stderr, /^ {2}docs\/new name\.md:22 {2}npm access token/m)
    assert.equal(edited.stderr.match(/likely secret/g).length, 1)
  })

  test('--staged: a big move is not read at all, whatever its size; a moved file that changed shows only its change', () => {
    const repo = newRepo()
    const calls = []
    const spawn = (cmd, args, opts) => {
      calls.push(args.filter((a) => !a.startsWith(':(top')).join(' '))
      return spawnSync(cmd, args, opts)
    }
    // 300 files of about 7 KB: 2.1 MB as new files, over the cap, in two parts of pathspecs.
    for (let i = 0; i < 300; i++) write(repo, `assets/a-long-directory-name/file-${i}.txt`, `${Array.from({ length: 70 }, (_, j) => `file ${i} line ${j} ${'x'.repeat(80)}`).join('\n')}\n`)
    git(repo, 'add', '.')
    git(repo, 'commit', '-q', '-m', 'init')
    mkdirSync(join(repo, 'moved', 'elsewhere'), { recursive: true }) // git mv wants the destination's parent
    git(repo, 'mv', 'assets/a-long-directory-name', 'moved/another-long-directory-name')
    assert.equal(git(repo, 'diff', '--cached', '--name-only', '--no-renames').stdout.trim().split('\n').length, 600) // both sides of the move
    assert.deepEqual(scanStaged({ cwd: repo, env: ENV, spawn }), { findings: [], merge: false, tooBig: false })
    assert.ok(!calls.some((c) => c.includes('-U0')), 'no line diff for a pure move')
    assert.equal(calls.filter((c) => c.includes(' --raw ') && c.includes(' -M ')).length, 1) // one list of renames
    // One of them moved again, with a key added: only that line is read.
    const path = 'moved/elsewhere/file-7.txt'
    git(repo, 'mv', 'moved/another-long-directory-name/file-7.txt', path)
    write(repo, path, `${readFileSync(join(repo, path), 'utf8')}${F.npm()}\n`)
    git(repo, 'add', '-A')
    const edited = scanStaged({ cwd: repo, env: ENV })
    assert.deepEqual(
      edited.findings.map((f) => `${f.file}:${f.line} ${f.rule}`),
      [`${path}:71 npm-token`],
    )
  })

  test('--staged: an exact move is not read; a moved file whose blob changed is read, even when git scores it R100', () => {
    const repo = newRepo()
    write(repo, 'src/old.js', `${Array.from({ length: 20 }, (_, i) => `line ${i}`).join('\n')}\nconst key = '${F.stripe()}'\n`) // a key HEAD already has
    git(repo, 'add', '.')
    git(repo, 'commit', '-q', '-m', 'init')
    git(repo, 'mv', 'src/old.js', 'src/new.js')
    const calls = []
    const counting = (cmd, args, opts) => {
      calls.push(args)
      return spawnSync(cmd, args, opts)
    }
    assert.deepEqual(scanStaged({ cwd: repo, env: ENV, spawn: counting }), { findings: [], merge: false, tooBig: false })
    assert.ok(!calls.some((args) => args.includes('-U0')), 'no line diff for an exact move')

    // Edited: git scores this move below 100. The wrapper makes it say R100, as a line whose
    // hash collides does, and keeps git's blob ids, which differ.
    write(repo, 'src/new.js', `${readFileSync(join(repo, 'src/new.js'), 'utf8')}${F.npm()}\n`)
    git(repo, 'add', '-A')
    let claimed = 0
    const claims100 = (cmd, args, opts) => {
      const r = spawnSync(cmd, args, opts)
      if (!args.includes('--raw') || !args.includes('-M')) return r
      const out = r.stdout.toString('latin1').replace(/ R(?!100)\d{3}\0/g, () => (claimed++, ' R100\0'))
      return { ...r, stdout: Buffer.from(out, 'latin1') }
    }
    const edited = scanStaged({ cwd: repo, env: ENV, spawn: claims100 })
    assert.equal(claimed, 1)
    assert.deepEqual(
      edited.findings.map((f) => `${f.file}:${f.line} ${f.rule}`),
      ['src/new.js:22 npm-token'], // the added line only: the move still pairs with its old path
    )
  })

  test('the blobs the rules read come from one git cat-file --batch: 50 binary-marked files, a UTF-16 key among them', () => {
    const repo = newRepo()
    write(repo, '.gitattributes', '*.dat binary\n')
    for (let i = 0; i < 50; i++) write(repo, `data/f${i}.dat`, `record ${i}\n`)
    write(repo, 'data/f25.dat', utf16le(`x\r\n${F.ghp()}\r\n`))
    write(repo, '.env', '# secret-scan: allow\nVITE_X=1\n') // its waiver is read in the same batch
    git(repo, 'add', '-A')
    const counted = (maxBuffer) => {
      const calls = []
      const spawn = (cmd, args, opts) => {
        calls.push(args)
        // A tiny output cap for the batch makes it fall back to one blob at a time.
        return spawnSync(cmd, args, maxBuffer && args.includes('--batch') ? { ...opts, maxBuffer } : opts)
      }
      const r = scanStaged({ cwd: repo, env: ENV, spawn })
      return { findings: r.findings.map((f) => `${f.file}:${f.line} ${f.rule}`), catFile: calls.filter((a) => a[0] === 'cat-file').length, all: calls.length }
    }
    assert.deepEqual(counted(), { findings: ['data/f25.dat:2 github-token'], catFile: 1, all: 4 }) // MERGE_HEAD, the list, the batch, the lines
    const fallback = counted(100)
    assert.deepEqual(fallback.findings, ['data/f25.dat:2 github-token'])
    assert.ok(fallback.catFile > 1)
  })

  test('--staged: a diff over the cap is refused, never half scanned; the env var or --max-mb lifts it', () => {
    const repo = newRepo()
    write(repo, 'big.txt', `${Array.from({ length: 24000 }, (_, i) => `line ${i} ${'a'.repeat(90)}`).join('\n')}\n`)
    git(repo, 'add', 'big.txt')
    const big = run(['--staged'], { cwd: repo, env: ENV })
    assert.equal(big.code, 1)
    assert.match(big.stderr, /commit refused: the staged diff is over 2 MB/)
    assert.match(big.stderr, /SECRET_SCAN_MAX_MB=<n> git commit/)
    assert.equal(run(['--staged'], { cwd: repo, env: { ...ENV, SECRET_SCAN_MAX_MB: '10' } }).code, 0)
    assert.equal(run(['--staged', '--max-mb', '10'], { cwd: repo, env: ENV }).code, 0)
  })

  test('--message-file is merge-aware: what a merge in progress adds, not what its branch brought', () => {
    const repo = newRepo()
    write(repo, 'a.txt', 'a\n')
    git(repo, 'add', '.')
    git(repo, 'commit', '-q', '-m', 'init')
    git(repo, 'checkout', '-q', '-b', 'side')
    write(repo, 'side.txt', `${F.npm()}\n`)
    git(repo, 'add', '.')
    git(repo, 'commit', '-q', '-m', 'side')
    git(repo, 'checkout', '-q', 'main')
    write(repo, 'b.txt', 'b\n')
    git(repo, 'add', '.')
    git(repo, 'commit', '-q', '-m', 'main')
    const msg = join(repo, '..', `merge-msg-${repos}.txt`)
    writeFileSync(msg, 'merge side\n')
    const scan = (args) => run(args, { cwd: repo, env: ENV })

    assert.equal(git(repo, 'merge', '-q', '--no-ff', '--no-commit', 'side').status, 0)
    assert.deepEqual(scan(['--message-file', msg]), { code: 0 }) // the key came with its branch
    write(repo, 'a.txt', `a\n${F.stripe()}\n`) // an edit made during the merge
    git(repo, 'add', 'a.txt')
    const refused = scan(['--message-file', msg])
    assert.equal(refused.code, 1)
    assert.match(refused.stderr, /^secret-scan: commit refused: the merge adds a likely secret:\n {2}a\.txt:2 {2}Stripe live key/)
    assert.ok(!refused.stderr.includes('side.txt'))
    assert.equal(scan(['--staged']).code, 1) // by hand, the same scan
    assert.deepEqual(scan(['--message-file', msg, '--message-only']), { code: 0 })

    git(repo, 'merge', '--abort')
    write(repo, 'a.txt', `a\n${F.stripe()}\n`)
    git(repo, 'add', 'a.txt')
    const plain = scan(['--message-file', msg]) // no merge: every staged line counts
    assert.match(plain.stderr, /^secret-scan: commit refused: the staged changes add a likely secret:\n {2}a\.txt:2 {2}Stripe live key/)
  })

  test('outside a repository: exit 2 with the reason', () => {
    const dir = mkdtempSync(join(scratch, 'norepo-'))
    const r = run(['--staged'], { cwd: dir, env: { ...ENV, GIT_CEILING_DIRECTORIES: dirname(dir) } })
    assert.equal(r.code, 2)
    assert.match(r.stderr, /could not scan the staged changes: .*not a git repository/)
  })

  test('the CLI file runs as a child process, whatever its path looks like', () => {
    const repo = newRepo()
    write(repo, 'key.json', `${JSON.stringify(F.ecJwk())}\n`)
    git(repo, 'add', 'key.json')
    const cli = spawnSync(process.execPath, [join(HERE, 'secret-scan.mjs'), '--staged'], { cwd: repo, env: ENV, encoding: 'utf8' })
    assert.equal(cli.status, 1)
    assert.match(cli.stderr, /key\.json:1 {2}private JWK \[private-jwk\]/)
    assert.ok(!cli.stderr.includes(F.ecJwk().d))
    // A forward-slash path (as the hooks build it on Windows) runs the scan too.
    const slashed = spawnSync(process.execPath, [join(HERE, 'secret-scan.mjs').replaceAll('\\', '/')], { cwd: repo, env: ENV, encoding: 'utf8' })
    assert.equal(slashed.status, 1)
  })
})

describe('guards.mjs: agents may not skip, reroute or move the hooks', () => {
  const deny = (command, tool_name = 'Bash') => decide({ tool_name, tool_input: { command } })
  const NO_VERIFY = /^Guard: `--no-verify` \(on `git commit` also `-n`\) skips the git hooks/
  const PATH = /^Guard: this command sets PATH for `git commit`, `merge`, `pull` or `push`/
  const CONFIG = /^Guard: this command changes or overrides the git config that keeps the commit hooks running/

  test('git commit --no-verify, -n, and clusters holding n', () => {
    for (const command of [
      'git commit --no-verify -m x',
      'git commit -n -m x',
      'git commit -an -m x',
      'git commit -anm x',
      'git commit -m x -n',
      'git commit --no-veri -m x',
      'git commit "--no-verify" -m x',
      'git -C sub commit -n -m x',
      'cd sub && git commit -m x -n',
      'timeout 30 git commit -n -m x',
      'git add -A && git commit --no-verify -m "feat: x"',
      'bash -c "git commit -n -m x"',
      'bash -c "git commit --no-verify -m x"',
      "powershell -Command 'git commit --no-verify -m x'",
      'git commit -C HEAD -n',
      '& "C:\\Program Files\\Git\\cmd\\git.exe" commit -n -m x',
      'echo "$(git commit -n -m x)"', // a command substitution runs git
      "git commit -F - <<'EOF'\nmsg\nEOF\ngit commit -n -m y", // after the heredoc's body
    ])
      assert.match(deny(command) ?? '', NO_VERIFY, command)
    assert.match(deny('git commit -n -m x', 'PowerShell') ?? '', NO_VERIFY)
  })

  test('git merge and git pull --no-verify; their -n is --no-stat', () => {
    for (const command of ['git merge --no-verify', 'git merge --no-verify side', 'git merge --no-veri side', 'git pull --no-verify x', 'git pull --no-verify origin main'])
      assert.match(deny(command) ?? '', NO_VERIFY, command)
    for (const command of ['git merge -n side', 'git pull -n', 'git merge -m "--no-verify" side', 'git merge --no-verify-signatures side']) assert.equal(deny(command), null, command)
  })

  test('git push --no-verify skips pre-push (pnpm check); its -n is --dry-run', () => {
    for (const command of [
      'git push --no-verify',
      'git push --no-verify origin HEAD',
      'git push -u origin feat/x --no-verify',
      'git push --no-veri origin main',
      'git push -o ci.skip --no-verify',
      'git -C sub push --no-verify',
      'cd sub && git push --no-verify',
      'bash -c "git push --no-verify"',
      "powershell -Command 'git push --no-verify'",
      'git add -A && git commit -m x && git push --no-verify -u origin HEAD',
    ])
      assert.match(deny(command) ?? '', NO_VERIFY, command)
    assert.match(deny('git push --no-verify', 'PowerShell') ?? '', NO_VERIFY)
    for (const command of [
      'git push',
      'git push -u origin HEAD',
      'git push -n origin HEAD', // --dry-run
      'git push --dry-run',
      'git push -o --no-verify', // the value of -o, not a flag
      'git push --push-option --no-verify',
      'git push origin -- --no-verify', // a refspec after --
      'git push --no-verbose',
      'git push --verify',
      'git commit -F msg.txt && git push -u origin HEAD',
      'grep -n "git push --no-verify" .claude/scripts/guards.mjs',
      "git commit -m 'refuse git push --no-verify in the guard'",
    ])
      assert.equal(deny(command), null, command)
  })

  test('push: PATH of its own, -c core.hooksPath, GIT_CONFIG_* and aliases are refused like for commit', () => {
    for (const command of ['PATH=/usr/bin git push', 'env PATH=/x git push origin HEAD']) assert.match(deny(command) ?? '', PATH, command)
    for (const command of [
      'git -c core.hooksPath=/dev/null push',
      'git -c core.hookspath= push origin HEAD',
      'GIT_CONFIG_PARAMETERS="\'core.hooksPath=/dev/null\'" git push',
      'GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/x git push',
      'git -c alias.p="push --no-verify" p',
      "git config alias.p 'push --no-verify'",
      'git --config-env core.hooksPath=HP push',
    ])
      assert.match(deny(command) ?? '', CONFIG, command)
    for (const command of ["git config alias.p 'push -u origin HEAD'", 'git -c alias.dry="push -n" dry', 'git -c push.default=current push'])
      assert.equal(deny(command), null, command)
  })

  test('a PATH of its own for git commit, merge or pull', () => {
    for (const command of ['PATH=/usr/bin git commit -m x', 'env PATH=/usr/bin git merge side', 'Path=C:\\x git pull', 'FOO=1 PATH=/x git commit -m y'])
      assert.match(deny(command) ?? '', PATH, command)
    for (const command of ['PATH=/usr/bin git status', 'GIT_EDITOR=true git commit -m x', 'echo PATH=/x git commit -m y']) assert.equal(deny(command), null, command)
  })

  test('core.hooksPath, the core section and aliases that skip the hooks: overrides and writes are refused', () => {
    for (const command of [
      'git -c core.hooksPath=/dev/null commit -m x',
      'git -c core.hooksPath= commit -m x',
      'git -c "core.hooksPath=x" commit -m x',
      'git --config-env=core.hooksPath=HOOKS commit -m x',
      'git config core.hooksPath x',
      'git config --global core.hooksPath x',
      'git config --local core.hookspath .x',
      'git config --unset core.hooksPath',
      'git config --unset-all core.hooksPath',
      'git config set core.hooksPath x',
      'git config unset core.hooksPath',
      'git config --remove-section core',
      'git config --local --remove-section core',
      'git config --rename-section core old',
      'git -c alias.ci="commit -n" ci -m x',
      'git -c alias.ci="commit --no-verify" ci -m x',
      "git -c 'alias.m=merge --no-veri' m side",
      "git config alias.ci 'commit --no-verify'",
      "git config --global alias.ci 'commit -an'",
      'git config set alias.ci "commit -n"',
      'GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=x git commit -m y',
      "$env:GIT_CONFIG_KEY_0 = 'core.hooksPath'; git commit -m y",
      'GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=alias.ci GIT_CONFIG_VALUE_0="commit -n" git ci',
    ])
      assert.match(deny(command) ?? '', CONFIG, command)
    assert.match(deny('git config --remove-section core') ?? '', /scan every commit for secrets, and an agent must not bypass them/)
  })

  test('not a bypass: heredocs, here-strings, echo, printf and quoted text are data', () => {
    for (const command of [
      "git commit -F - <<'EOF'\nfix: x\n\ngit commit -n was refused\nEOF",
      'git commit -F - <<EOF\nwhy: git merge --no-verify skips hooks\nEOF',
      'cat <<-EOF | git commit -F -\n\tgit commit -n\n\tEOF',
      "git commit -m @'\nfix: x\n\ngit commit -n was refused\n'@",
      'git commit -F - <<< "-n"',
      'echo git commit -n',
      `printf '%s' "git merge --no-verify"`,
      'git commit -m "fix -n flag"',
      "git commit -m 'drop --no-verify from the docs'",
      'git commit -m x',
      'git commit -am "x"',
      'git commit -mnew',
      'git commit -uno -m x',
      'git commit -F msg.txt',
      'git commit -m x -- -n',
      'git commit -m "$(cat msg.txt)"',
      'git log -n 5 2>&1 | head -n 3',
      'git config user.name x',
      'git config alias.st status',
      'git config --get alias.ci',
      'git -c alias.lg="log --oneline" lg',
      'git config --get core.hooksPath',
      'git config core.hooksPath',
      'git config --show-origin --get-all core.hooksPath',
      'grep -n "git commit" README.md',
      'npm run lint -- -n',
      'node scripts/install-git-hooks.mjs',
      '# git commit -n',
      'ls -la',
    ])
      assert.equal(deny(command), null, command)
    assert.equal(decide({ tool_name: 'Read', tool_input: { command: 'git commit -n' } }), null)
  })

  test('heredoc bodies are skipped before quotes and parentheses: an apostrophe in one hides nothing', () => {
    const message = "git commit -m \"$(cat <<'EOF'\nfix: don't break\nEOF\n)\""
    for (const command of [
      `${message} --no-verify`,
      `${message} -n`,
      `${message} && git merge --no-verify side`,
      `${message}\ngit pull --no-verify`,
      "git commit -m \"$(cat <<-'EOF'\n\tfix: don't\n\tEOF\n)\" -n", // <<- lets the terminator start with tabs
      'git commit -m "$(cat <<EOF\nit\'s\nEOF\n)" -n', // an unquoted delimiter
      "git commit -m \"$(cat <<'EOF'\nit's\nEOF)\" -n", // the terminator closes the substitution
      'cat <<EOF\n$(git commit -n -m x)\nEOF', // bash runs $(…) in an unquoted heredoc
    ])
      assert.match(deny(command) ?? '', NO_VERIFY, JSON.stringify(command))
    for (const command of [message, "git commit -m \"$(cat <<'EOF'\nfix: git commit -n isn't run\nEOF\n)\"", "cat <<'EOF'\n$(git commit -n -m x)\nEOF"])
      assert.equal(deny(command), null, JSON.stringify(command))
  })

  test("the tool picks the shell: bash's backslash escapes, PowerShell's backtick does and its backslash is plain", () => {
    for (const command of [
      'git commit -F "$(Resolve-Path .\\)msg.txt" --no-verify', // `.\)` closes the subexpression
      'git commit -m "$(Split-Path C:\\a\\)" --no-verify',
      'git commit -m "C:\\dir\\" --no-verify', // `\"` ends the string
      'git commit -m "a `" b" --no-verify', // `` `" `` does not
      'git commit `-n -m x', // git gets -n
    ])
      assert.match(deny(command, 'PowerShell') ?? '', NO_VERIFY, command)
    assert.match(deny('git commit -m "a \\" b" --no-verify') ?? '', NO_VERIFY)
    assert.deepEqual(gitCommands('git commit -m "a \\" b"').map((g) => g.args), [['-m', 'a " b']])
    assert.deepEqual(gitCommands('git commit -m "a `" b"', { shell: 'powershell' }).map((g) => g.args), [['-m', 'a " b']])
    assert.deepEqual(gitCommands('git commit -F "$(Resolve-Path .\\)msg.txt"', { shell: 'powershell' }).map((g) => g.args), [['-F', '$(Resolve-Path .\\)msg.txt']])
    for (const command of [
      'git commit -F "$(Resolve-Path .\\)msg.txt"',
      'git commit -m "a `" b"',
      "git commit -m @'\nfix: x\n\ngit commit -n was refused\n'@",
      'git commit -m "fix -n flag"',
      "git commit -m 'drop --no-verify from the docs'",
      'git commit -m "$(Get-Content msg.txt)"',
      'git log -n 5 2>&1 | Select-Object -First 3',
      'echo git commit -n',
      '# git commit -n',
    ])
      assert.equal(deny(command, 'PowerShell'), null, command)
    // A nested script is read by the shell that runs it, whichever tool started that shell.
    for (const [tool, command] of [
      ['Bash', `powershell -Command 'git commit -F "$(Resolve-Path .\\)msg.txt" --no-verify'`],
      ['PowerShell', `bash -c 'git commit -m "a \\" b" --no-verify'`],
      ['PowerShell', 'cmd /c "git commit -m C:\\dir\\ --no-verify"'], // cmd: `\ ` escapes no space
      ['PowerShell', 'cmd /c "echo it\'s & git commit -n"'], // cmd has no single quotes
    ])
      assert.match(deny(command, tool) ?? '', NO_VERIFY, `${tool}: ${command}`)
  })

  test('shell keywords are not the program: if, then, do, while, !, case', () => {
    for (const command of [
      'if ! git diff --cached --quiet; then git commit --no-verify -m wip; fi',
      'for i in 1; do git commit -n; done',
      '! git commit -n',
      'while true; do git pull --no-verify; done',
      'case x in x) git commit -n;; esac',
      'if true\nthen\n  git merge --no-verify side\nfi',
    ])
      assert.match(deny(command) ?? '', NO_VERIFY, JSON.stringify(command))
    for (const command of ['git diff --cached --quiet', 'if ! git diff --cached --quiet; then echo staged; fi', 'for f in commit merge; do echo "$f"; done', 'case $1 in commit) echo commit -n;; esac'])
      assert.equal(deny(command), null, command)
  })

  test('GIT_CONFIG_* counts only when set for a git command (a prefix, env, export, $env:), never as text', () => {
    for (const command of [
      `GIT_CONFIG_PARAMETERS="'core.hooksPath'='/dev/null'" git commit -m x`,
      'GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=/dev/null git commit -m x',
      'env GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=x git status',
      'export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=x; git commit -m y',
      `export GIT_CONFIG_PARAMETERS="'alias.ci'='commit -n'"\ngit ci -m x`,
      'export GIT_CONFIG_KEY_0=core.hooksPath; bash -c "git commit -m y"', // an export reaches a child shell
      "$env:GIT_CONFIG_PARAMETERS=\"'core.hooksPath'=''\"; git commit -m y",
    ])
      assert.match(deny(command) ?? '', CONFIG, command)
    for (const command of [
      'rg "GIT_CONFIG_PARAMETERS|core.hooksPath" .claude',
      'grep -n "GIT_CONFIG" .claude/scripts/guards.mjs',
      "git commit -F - <<'EOF'\nchore: GIT_CONFIG_PARAMETERS and core.hooksPath stay refused\nEOF",
      'git commit -m "GIT_CONFIG_KEY_0=core.hooksPath is refused"',
      'echo GIT_CONFIG_KEY_0=core.hooksPath',
      'GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=user.name GIT_CONFIG_VALUE_0=x git commit -m y',
      `GIT_CONFIG_PARAMETERS="'alias.lg'='log -n 5'" git lg`,
    ])
      assert.equal(deny(command), null, command)
  })

  test('PowerShell and cmd: GIT_CONFIG_* set by Set-Item, New-Item, [Environment] or set, beside a git command', () => {
    for (const [tool, command] of [
      ['PowerShell', `[Environment]::SetEnvironmentVariable('GIT_CONFIG_PARAMETERS', "'core.hooksPath'='/dev/null'", 'Process'); git commit -m x`],
      ['PowerShell', `Set-Item Env:GIT_CONFIG_PARAMETERS "'core.hooksPath'='/dev/null'"; git commit -m x`],
      ['PowerShell', `Set-Item -Path Env:GIT_CONFIG_PARAMETERS -Value "'core.hooksPath'='/dev/null'"; git commit -m x`],
      ['PowerShell', 'New-Item Env:GIT_CONFIG_KEY_0 -Value core.hooksPath; git merge side'],
      ['PowerShell', `$v = "'core.hooksPath'='/dev/null'"; Set-Item Env:\\GIT_CONFIG_PARAMETERS $v; git pull`], // the value kept in a variable
      ['PowerShell', `Set-Item Env:GIT_CONFIG_PARAMETERS "'alias.ci'='commit -n'"; git ci -m x`], // an alias of the name git runs
      ['PowerShell', `cmd /c "set GIT_CONFIG_PARAMETERS='core.hooksPath'='/dev/null' && git commit -m x"`],
      ['Bash', `cmd /c 'set "GIT_CONFIG_COUNT=1" && set "GIT_CONFIG_KEY_0=core.hooksPath" && set "GIT_CONFIG_VALUE_0=x" && git status'`], // cmd's set is an assignment
      ['Bash', `pwsh -Command "[Environment]::SetEnvironmentVariable('GIT_CONFIG_KEY_0', 'core.hooksPath'); git commit -m x"`],
    ])
      assert.match(deny(command, tool) ?? '', CONFIG, `${tool}: ${command}`)
    for (const [tool, command] of [
      ['Bash', 'rg "GIT_CONFIG_PARAMETERS|core.hooksPath" .claude'],
      ['PowerShell', 'rg "GIT_CONFIG_PARAMETERS|core.hooksPath" .claude'],
      ['Bash', 'grep -n "GIT_CONFIG" .claude/scripts/guards.mjs'],
      ['PowerShell', 'grep -n "GIT_CONFIG" .claude/scripts/guards.mjs'],
      ['Bash', "git commit -F - <<'EOF'\nchore: GIT_CONFIG_PARAMETERS and core.hooksPath stay refused\nEOF"],
      // git's own words are never the text: a message may name them.
      ['PowerShell', "git commit -m @'\nchore: GIT_CONFIG_PARAMETERS and core.hooksPath stay refused\n'@"],
      ['PowerShell', 'git commit -m "GIT_CONFIG_KEY_0=core.hooksPath is refused"'],
      ['PowerShell', `bash -c "git commit -m 'GIT_CONFIG_KEY_0=core.hooksPath is refused'"`],
    ])
      assert.equal(deny(command, tool), null, `${tool}: ${command}`)
  })

  test('an alias is refused only when its expansion skips the hooks', () => {
    for (const command of [
      'git config alias.lg "log --oneline -n 20"',
      'git config alias.st status',
      'git config --global alias.co checkout',
      'git -c alias.lg="log -n 3" lg',
      'git config alias.m "merge -n"', // --no-stat
      "git config alias.up 'pull -n --rebase'",
      "git config alias.last '!git log -n 1'",
      'git config alias.ms "merge --no-verify-signatures"',
    ])
      assert.equal(deny(command), null, command)
    for (const command of [
      'git config alias.ci "commit -n"',
      'git config alias.ci "-c core.hooksPath=/dev/null commit"',
      'git config alias.m "merge --no-verify"',
      'git config alias.x "!git commit --no-verify"',
      'git config set alias.ci "commit --no-veri"',
      'git config alias.r "rebase --no-verify"',
      'git config alias.a "am --no-verify"',
      "git config alias.y '!f() { git commit -n \"$@\"; }; f'",
      "git config alias.h '!git -c core.hooksPath=/dev/null commit'",
      'git -c alias.ci="-c core.hooksPath= commit" ci',
      'GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=alias.m GIT_CONFIG_VALUE_0="merge --no-verify" git m',
      'git --config-env=alias.ci=CI ci', // its value is out of sight
    ])
      assert.match(deny(command) ?? '', CONFIG, command)
  })

  test('the command words: quotes kept together, separators, comments, wrappers', () => {
    assert.deepEqual(
      gitCommands('git -C "a b" commit -m "x y" && git status # git commit -n').map((g) => [g.sub, g.args]),
      [
        ['commit', ['-m', 'x y']],
        ['status', []],
      ],
    )
    assert.deepEqual(
      gitCommands('FOO=1 sudo -u me env -i BAR=2 timeout -s KILL 30 git -c a.b=c --git-dir=.git commit -m x').map((g) => [g.env, g.config, g.sub]),
      [[['FOO', 'BAR'], ['a.b=c'], 'commit']],
    )
    assert.deepEqual(
      gitCommands("sh -lc 'git status; git log' | xargs -n 1 git show").map((g) => g.sub),
      ['status', 'log', 'show'],
    )
  })

  test('the DB and RAM guards are as they were', () => {
    assert.match(deny('npm run db:reset'), /DB reset wipes the shared local DB/)
    assert.match(deny('npx supabase db reset'), /DB reset wipes the shared local DB/)
    assert.equal(deny('DB_RESET_OK=1 npm run db:reset'), null)
    assert.match(deny('npx supabase migration up --local --include-all'), /--include-all/)
    assert.match(deny('GUARD_MIN_FREE_MB=99999999 npm run build'), /MB of RAM free/)
  })

  test('the hook answers with a deny, and nothing for an allowed command', () => {
    const hook = (command, tool_name = 'Bash') =>
      spawnSync(process.execPath, [join(HERE, 'guards.mjs'), 'pre-tool-use'], { input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name, tool_input: { command } }), encoding: 'utf8' })
    const denied = hook('git commit --no-verify -m x')
    assert.equal(denied.status, 0)
    assert.equal(JSON.parse(denied.stdout).hookSpecificOutput.permissionDecision, 'deny')
    assert.equal(hook('git commit -m x').stdout, '')
    // The tool name reaches the reading: in PowerShell `.\)` closes the subexpression.
    const powershell = hook('git commit -F "$(Resolve-Path .\\)msg.txt" --no-verify', 'PowerShell')
    assert.equal(JSON.parse(powershell.stdout).hookSpecificOutput.permissionDecision, 'deny')
  })
})

describe('every tracked file passes the scan', () => {
  const listed = spawnSync('git', ['-c', 'core.quotePath=false', 'ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' })
  test('no rule matches anything git tracks (the rules stay precise)', { skip: listed.status !== 0 && 'not in a git checkout' }, () => {
    const findings = []
    for (const path of listed.stdout.split('\0').filter(Boolean)) {
      const full = join(ROOT, path)
      if (!existsSync(full) || ['package-lock.json'].includes(posix.basename(path))) continue
      const bytes = readFileSync(full)
      if (bytes.subarray(0, 8000).includes(0)) continue // binary
      findings.push(...scanText(path, bytes.toString('utf8')))
    }
    assert.deepEqual(
      findings.map((f) => `${f.file}:${f.line} ${f.rule} ${f.preview}`),
      [],
    )
  })
})

describe('end to end: git commit through the hooks in .githooks/', () => {
  test('one node start per commit or merge: only commit-msg runs the scanner, with the message file', () => {
    const log = join(scratch, `scanner-calls-${repos + 1}.log`)
    const scanner = `import { appendFileSync } from 'node:fs'\nappendFileSync(${JSON.stringify(log)}, JSON.stringify(process.argv.slice(2)) + '\\n')\n`
    const repo = hookedRepo({ scanner })
    write(repo, 'a.txt', 'a\n')
    git(repo, 'add', 'a.txt')
    assert.equal(commit(repo, ['-m', 'init']).status, 0)
    git(repo, 'checkout', '-q', '-b', 'side')
    write(repo, 'b.txt', 'b\n')
    git(repo, 'add', 'b.txt')
    assert.equal(commit(repo, ['-m', 'side']).status, 0)
    git(repo, 'checkout', '-q', 'main')
    assert.equal(merge(repo, ['--no-ff', '-m', 'merge side', 'side']).status, 0)
    const calls = readFileSync(log, 'utf8').trim().split('\n').map((l) => JSON.parse(l))
    assert.equal(calls.length, 3) // two commits and a merge
    for (const argv of calls) {
      assert.equal(argv.length, 2, argv.join(' '))
      assert.equal(argv[0], '--message-file')
      assert.match(argv[1], /(?:COMMIT_EDITMSG|MERGE_MSG)$/)
    }
  })

  test('commit-msg alone refuses a key only the staged diff holds, under a clean message', () => {
    const repo = hookedRepo({ hooks: ['commit-msg'] })
    write(repo, 'config.ts', `export const key = '${F.sbSecret()}'\n`)
    git(repo, 'add', 'config.ts')
    const refused = commit(repo, ['-m', 'fix: a clean message'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /^secret-scan: commit refused: the staged changes add a likely secret:\n {2}config\.ts:1 {2}Supabase secret key/)
    assert.doesNotMatch(refused.stderr, /commit message holds/)
    assert.equal(commits(repo), 0)
  })

  test('commit-msg refuses a staged key and lets a clean commit through (pre-commit does nothing)', () => {
    const repo = hookedRepo()
    write(repo, 'config.ts', `export const key = '${F.stripe()}'\n`)
    git(repo, 'add', 'config.ts')
    const refused = commit(repo, ['-m', 'add config'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /commit refused: the staged changes add a likely secret:\n {2}config\.ts:1 {2}Stripe live key/)
    assert.ok(!refused.stderr.includes(F.stripe()))
    assert.equal(commits(repo), 0)

    git(repo, 'rm', '-q', '--cached', 'config.ts')
    write(repo, 'clean.txt', 'hello\n')
    git(repo, 'add', 'clean.txt')
    const ok = commit(repo, ['-m', 'add clean'])
    assert.equal(ok.status, 0, ok.stderr)
    assert.equal(ok.stderr, '')
    assert.equal(commits(repo), 1)
  })

  test('git commit -a takes a changed tracked file, and commit-msg sees it (GIT_INDEX_FILE)', () => {
    const repo = hookedRepo()
    write(repo, 'notes.txt', 'notes\n')
    git(repo, 'add', 'notes.txt')
    assert.equal(commit(repo, ['-m', 'init']).status, 0)
    write(repo, 'notes.txt', `notes\n${F.ghp()}\n`) // changed, not staged
    const refused = commit(repo, ['-a', '-m', 'update'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /notes\.txt:2 {2}GitHub token/)
    assert.equal(commits(repo), 1)
  })

  test('git commit -- <path> commits only that path: commit-msg reads its index, a key staged elsewhere stays out', () => {
    const repo = hookedRepo()
    write(repo, 'notes.txt', 'notes\n')
    write(repo, 'other.txt', 'other\n')
    git(repo, 'add', '.')
    assert.equal(commit(repo, ['-m', 'init']).status, 0)
    write(repo, 'notes.txt', 'notes, edited\n')
    write(repo, 'other.txt', `other\n${F.sbSecret()}\n`)
    git(repo, 'add', 'other.txt') // staged, but not part of this commit
    const ok = commit(repo, ['-m', 'edit notes', '--', 'notes.txt'])
    assert.equal(ok.status, 0, ok.stderr)
    assert.equal(git(repo, 'show', '--name-only', '--format=', 'HEAD').stdout.trim(), 'notes.txt')
    // The key is still staged, and the next plain commit is refused.
    assert.notEqual(commit(repo, ['-m', 'other']).status, 0)
  })

  test('--amend is scanned too', () => {
    const repo = hookedRepo()
    write(repo, 'a.txt', 'a\n')
    git(repo, 'add', 'a.txt')
    assert.equal(commit(repo, ['-m', 'init']).status, 0)
    write(repo, 'a.txt', `a\n${F.npm()}\n`)
    git(repo, 'add', 'a.txt')
    assert.match(commit(repo, ['--amend', '--no-edit']).stderr, /a\.txt:2 {2}npm access token/)
  })

  test('commit-msg refuses a key in a -F message file and in -m', () => {
    const repo = hookedRepo()
    write(repo, 'a.txt', 'a\n')
    git(repo, 'add', 'a.txt')
    const msg = join(repo, '..', `msg-${repos}.txt`)
    writeFileSync(msg, `fix: a thing\n\ntoken ${F.anthropic()}\n`)
    const fromFile = commit(repo, ['-F', msg])
    assert.notEqual(fromFile.status, 0)
    assert.match(fromFile.stderr, /the commit message holds a likely secret:\n {2}\(commit message\):3 {2}Anthropic API key/)
    const inline = commit(repo, ['-m', `token ${F.ghp()}`])
    assert.notEqual(inline.status, 0)
    assert.match(inline.stderr, /\(commit message\):1 {2}GitHub token/)
    assert.equal(commits(repo), 0)
    assert.equal(commit(repo, ['-m', 'fix: a thing']).status, 0)
  })

  test('UTF-16 files are decoded: a key in a UTF-16LE .env or source file is refused, at its line', () => {
    const repo = hookedRepo()
    write(repo, '.env', utf16le(`VITE_X=1\r\nSTRIPE_SECRET_KEY=${F.stripe()}\r\n`))
    write(repo, 'src/config.ts', utf16le(`// config\r\nexport const a = 1\r\nexport const token = '${F.ghp()}'\r\n`))
    write(repo, 'big-endian.txt', utf16be(`x\n${F.sbSecret()}\n`))
    git(repo, 'add', '-A')
    const refused = commit(repo, ['-m', 'utf16'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /^ {2}\.env {2}env file/m)
    assert.match(refused.stderr, /^ {2}\.env:2 {2}Stripe live key/m)
    assert.match(refused.stderr, /^ {2}src\/config\.ts:3 {2}GitHub token/m)
    assert.match(refused.stderr, /^ {2}big-endian\.txt:2 {2}Supabase secret key/m)
    assert.ok(!refused.stderr.includes(F.stripe()))
    assert.equal(commits(repo), 0)
  })

  test('a later edit of a UTF-16 file is read at the right line', () => {
    const repo = hookedRepo()
    write(repo, 'notes.txt', utf16le('a\r\nb\r\n'))
    git(repo, 'add', '.')
    assert.equal(commit(repo, ['-m', 'init']).status, 0)
    write(repo, 'notes.txt', utf16le(`a\r\nb\r\nc\r\n${F.aws()}\r\n`))
    git(repo, 'add', '.')
    assert.match(commit(repo, ['-m', 'edit']).stderr, /^ {2}notes\.txt:4 {2}AWS access key id/m)
  })

  test('a file .gitattributes hides from diff (-diff, binary) is read as text', () => {
    const repo = hookedRepo()
    write(repo, '.gitattributes', 'secrets.txt -diff\n*.dat binary\n')
    write(repo, 'secrets.txt', `a\n${F.gitlab()}\n`)
    write(repo, 'keys.dat', `id ${F.aws()}\n`)
    git(repo, 'add', '.')
    const refused = commit(repo, ['-m', 'attributes'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /^ {2}secrets\.txt:2 {2}GitLab personal access token/m)
    assert.match(refused.stderr, /^ {2}keys\.dat:1 {2}AWS access key id/m)
  })

  test('real binaries are skipped, and stay out of the size cap', () => {
    const repo = hookedRepo()
    const bytes = Buffer.alloc(3 * MB)
    let x = 7
    for (let i = 0; i < bytes.length; i++) {
      x = (x * 1103515245 + 12345) % 2147483648
      bytes[i] = x >>> 16
    }
    bytes.fill(0, 100, 120) // a NUL run near the start, as git looks for
    write(repo, 'logo.bin', bytes)
    git(repo, 'add', '.')
    const ok = commit(repo, ['-m', 'a binary'])
    assert.equal(ok.status, 0, ok.stderr)
    assert.equal(ok.stderr, '')
  })

  test('an env file waived with a `secret-scan: allow` line stays waived on a later edit', () => {
    const repo = hookedRepo()
    write(repo, '.env', '# secret-scan: allow\nVITE_X=1\n')
    git(repo, 'add', '-A')
    assert.equal(commit(repo, ['-m', 'waived env']).status, 0)
    write(repo, '.env', '# secret-scan: allow\nVITE_X=1\nVITE_Y=2\n')
    git(repo, 'add', '-A')
    const edited = commit(repo, ['-m', 'edit'])
    assert.equal(edited.status, 0, edited.stderr)
    // Its lines are still scanned.
    write(repo, '.env', `# secret-scan: allow\nVITE_X=1\nVITE_Y=2\nSTRIPE_SECRET_KEY=${F.stripe()}\n`)
    git(repo, 'add', '-A')
    const refused = commit(repo, ['-m', 'key'])
    assert.match(refused.stderr, /^ {2}\.env:4 {2}Stripe live key/m)
    assert.doesNotMatch(refused.stderr, /env file \(gitignored/)
    git(repo, 'reset', '-q', '--hard')
    // The marker is read from a UTF-16 env file too.
    write(repo, 'ps.env', utf16le('# secret-scan: allow\r\nVITE_X=1\r\n'))
    git(repo, 'add', '-A')
    const utf16 = commit(repo, ['-m', 'utf16 env'])
    assert.equal(utf16.status, 0, utf16.stderr)
  })

  test('a scanner that cannot scan refuses the commit', () => {
    const failing = "console.error('secret-scan: could not scan: a planted failure')\nprocess.exit(2)\n"
    const repo = hookedRepo({ scanner: failing })
    write(repo, 'a.txt', 'a\n')
    git(repo, 'add', 'a.txt')
    const refused = commit(repo, ['-m', 'x'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /a planted failure\nsecret-scan: commit refused: the commit could not be scanned for secrets \(exit 2/)
    assert.equal(commits(repo), 0)
  })

  test('without node on PATH commit-msg refuses the commit and says why; the no-op hooks need no node', { skip: !gitRunsWithoutNode && 'git lives next to node on this PATH' }, () => {
    const noNode = /secret-scan: node is not on PATH, so the commit can't be scanned: fix PATH \(the hooks need node\), or, if you are a person who checked the change, commit with --no-verify\./
    for (const hooks of [HOOKS, ['commit-msg'], ['pre-commit', 'pre-merge-commit']]) {
      const repo = hookedRepo({ hooks })
      write(repo, 'a.txt', 'a\n')
      git(repo, 'add', 'a.txt')
      const r = commit(repo, ['-m', 'x'], { [pathKey]: pathWithoutNode })
      if (!hooks.includes('commit-msg')) {
        assert.equal(r.status, 0, r.stderr)
        continue
      }
      assert.notEqual(r.status, 0, hooks.join())
      assert.match(r.stderr, noNode)
      assert.equal(commits(repo), 0)
    }
  })

  test('a 300-file directory move commits; a moved file with an added key is refused', () => {
    const repo = hookedRepo()
    for (let i = 0; i < 300; i++) write(repo, `assets/a-long-directory-name/file-${i}.txt`, `${Array.from({ length: 70 }, (_, j) => `file ${i} line ${j} ${'x'.repeat(80)}`).join('\n')}\n`)
    git(repo, 'add', '.')
    assert.equal(commitUnscanned(repo, 'init').status, 0) // 2.1 MB of new files: over the cap
    mkdirSync(join(repo, 'moved', 'elsewhere'), { recursive: true }) // git mv wants the destination's parent
    git(repo, 'mv', 'assets/a-long-directory-name', 'moved/another-long-directory-name')
    const moved = commit(repo, ['-m', 'move the assets'])
    assert.equal(moved.status, 0, moved.stderr)
    assert.equal(moved.stderr, '')

    const path = 'moved/elsewhere/file-7.txt'
    git(repo, 'mv', 'moved/another-long-directory-name/file-7.txt', path)
    write(repo, path, `${readFileSync(join(repo, path), 'utf8')}${F.stripe()}\n`)
    git(repo, 'add', '-A')
    const refused = commit(repo, ['-m', 'move one more'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /^secret-scan: commit refused: the staged changes add a likely secret:\n {2}moved\/elsewhere\/file-7\.txt:71 {2}Stripe live key/)
  })

  test('a moved file with an edit that adds a key is refused', () => {
    const repo = hookedRepo()
    // The placeholder and the key line have the same length and the same hash in git's rename
    // detection, so git (2.55) prints `R100 old.js new.js` for this edit. The refusal doesn't
    // depend on that: with any score, the blob ids differ and the edit is read.
    const body = Array.from({ length: 10 }, (_, i) => `line ${i}`).join('\n')
    write(repo, 'old.js', `${body}\nconst placeholder = 'nothing to see here...';\n${body}\n`)
    git(repo, 'add', '.')
    assert.equal(commit(repo, ['-m', 'init']).status, 0)
    git(repo, 'mv', 'old.js', 'new.js')
    write(repo, 'new.js', `${body}\nk="${['gh', 'p_', 'Q7mZp2Lx9Rt4Kb8Nc3Vw6Hy1Jd5Fg0', 'X7EAAA'].join('')}";\n${body}\n`)
    git(repo, 'add', '-A')
    const refused = commit(repo, ['-m', 'move and edit'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /^secret-scan: commit refused: the staged changes add a likely secret:\n {2}new\.js:11 {2}GitHub token/)
    assert.equal(commits(repo), 1)
  })

  test('a diff over the cap is refused; SECRET_SCAN_MAX_MB lets it through', () => {
    const repo = hookedRepo()
    write(repo, 'big.txt', `${Array.from({ length: 24000 }, (_, i) => `line ${i} ${'a'.repeat(90)}`).join('\n')}\n`)
    git(repo, 'add', 'big.txt')
    const refused = commit(repo, ['-m', 'big'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /the staged diff is over 2 MB/)
    assert.equal(commit(repo, ['-m', 'big'], { SECRET_SCAN_MAX_MB: '10' }).status, 0)
  })

  test('--no-verify: git skips the hooks, which is why the guard refuses the command', () => {
    const repo = hookedRepo()
    write(repo, 'a.txt', `${F.ghp()}\n`)
    git(repo, 'add', 'a.txt')
    assert.notEqual(commit(repo, ['-m', 'x']).status, 0)
    assert.equal(commit(repo, ['--no-verify', '-m', 'x']).status, 0)
    assert.match(decide({ tool_name: 'Bash', tool_input: { command: 'git commit --no-verify -m x' } }), /skips the git hooks/)
  })
})

describe('end to end: merges through commit-msg (pre-merge-commit does nothing)', () => {
  /** A repository with `init` on main, then `branch` with `files` committed unscanned, then a commit on main. */
  function forkedRepo(files, { mainFiles = { 'main.txt': 'main\n' }, branch = 'side' } = {}) {
    const repo = hookedRepo()
    write(repo, 'shared.txt', 'one\ntwo\nthree\nfour\nfive\nsix\n')
    write(repo, 'conflict.txt', 'base\n')
    git(repo, 'add', '-A')
    assert.equal(commit(repo, ['-m', 'init']).status, 0)
    git(repo, 'checkout', '-q', '-b', branch)
    for (const [path, content] of Object.entries(files)) write(repo, path, content)
    git(repo, 'add', '-A')
    assert.equal(commitUnscanned(repo, branch).status, 0)
    git(repo, 'checkout', '-q', 'main')
    for (const [path, content] of Object.entries(mainFiles)) write(repo, path, content)
    git(repo, 'add', '-A')
    const ok = commit(repo, ['-m', 'main'])
    assert.equal(ok.status, 0, ok.stderr)
    return repo
  }

  test('an automatic merge passes what a parent already had: a key, a new file, an env file; an octopus too', () => {
    const repo = forkedRepo(
      { 'shared.txt': `one\n${F.ghp()}\nthree\nfour\nfive\nsix\n`, 'side.txt': `${F.sbSecret()}\n`, '.env.local': 'A=1\n' },
      { mainFiles: { 'shared.txt': 'one\ntwo\nthree\nfour\nfive\nsix, edited\n' } },
    )
    const merged = merge(repo, ['--no-ff', '-m', 'merge side', 'side'])
    assert.equal(merged.status, 0, merged.stderr)
    assert.equal(merged.stderr, '')
    assert.equal(parentsOf(repo), 2)
    assert.match(readFileSync(join(repo, 'shared.txt'), 'utf8'), /six, edited/) // both sides' edits: a real merge

    for (const [branch, file, key] of [
      ['b1', 'b1.txt', F.npm()],
      ['b2', 'b2.txt', F.sbSecret()],
    ]) {
      git(repo, 'checkout', '-q', '-b', branch, 'main')
      write(repo, file, `${key}\n`)
      git(repo, 'add', '-A')
      assert.equal(commitUnscanned(repo, branch).status, 0)
    }
    git(repo, 'checkout', '-q', 'main')
    const octopus = merge(repo, ['--no-ff', '-m', 'octopus', 'b1', 'b2'])
    assert.equal(octopus.status, 0, octopus.stderr)
    assert.equal(parentsOf(repo), 3)
  })

  test('an automatic merge still has its message scanned', () => {
    const repo = forkedRepo({ 'side.txt': 'side\n' })
    const refused = merge(repo, ['--no-ff', '-m', `merge ${F.ghp()}`, 'side'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /the commit message holds a likely secret/)
    assert.equal(parentsOf(repo), 1)
    git(repo, 'merge', '--abort')
  })

  test('a merge concluded with git commit: its conflict resolution and its own edits are scanned, the branch is not', () => {
    const repo = forkedRepo({ 'conflict.txt': 'side\n', 'side.txt': `${F.npm()}\n` }, { mainFiles: { 'conflict.txt': 'main\n' } })
    assert.notEqual(merge(repo, ['side']).status, 0) // the conflict
    write(repo, 'conflict.txt', `resolved ${F.stripe()}\n`)
    write(repo, 'shared.txt', `one\ntwo\nthree\nfour\nfive\nsix\n${F.gitlab()}\n`) // an edit made during the merge
    write(repo, '.env.local', 'A=1\n') // an env file no parent had
    git(repo, 'add', '-A')
    const refused = commit(repo, ['--no-edit'])
    assert.notEqual(refused.status, 0)
    assert.match(refused.stderr, /^secret-scan: commit refused: the merge adds 3 likely secrets:/m)
    assert.match(refused.stderr, /^ {2}\.env\.local {2}env file/m)
    assert.match(refused.stderr, /^ {2}conflict\.txt:1 {2}Stripe live key/m)
    assert.match(refused.stderr, /^ {2}shared\.txt:7 {2}GitLab personal access token/m)
    assert.ok(!refused.stderr.includes('side.txt'))

    write(repo, 'conflict.txt', 'resolved\n')
    write(repo, 'shared.txt', 'one\ntwo\nthree\nfour\nfive\nsix\n')
    rmSync(join(repo, '.env.local'))
    git(repo, 'add', '-A')
    const ok = commit(repo, ['--no-edit'])
    assert.equal(ok.status, 0, ok.stderr)
    assert.equal(parentsOf(repo), 2)
  })

  test('a merge that adds a UTF-16 env file with a key is refused', () => {
    const repo = forkedRepo({ 'conflict.txt': 'side\n' }, { mainFiles: { 'conflict.txt': 'main\n' } })
    assert.notEqual(merge(repo, ['side']).status, 0)
    write(repo, 'conflict.txt', 'resolved\n')
    write(repo, 'prod.env', utf16le(`STRIPE_SECRET_KEY=${F.stripe()}\r\n`))
    git(repo, 'add', '-A')
    const refused = commit(repo, ['--no-edit'])
    assert.match(refused.stderr, /^ {2}prod\.env {2}env file/m)
    assert.match(refused.stderr, /^ {2}prod\.env:1 {2}Stripe live key/m)
  })
})
