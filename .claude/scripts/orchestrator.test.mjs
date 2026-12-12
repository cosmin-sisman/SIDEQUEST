// Tests for the orchestrator guard: worker-only commands are refused where the shell would run
// them, and the same words as data (a quoted argument, an issue body, a heredoc) are not.
//   node --test .claude/scripts/
import assert from 'node:assert/strict'
import { copyFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, test } from 'node:test'
import { pathToFileURL } from 'node:url'
import { accountKey, blockedCommand, identityLine, maintainers, resolveLogin } from './orchestrator.mjs'

describe('orchestrator guard: blockedCommand', () => {
  test('a worker-only command in a command position is refused', () => {
    const cases = [
      ['git push', 'git push'],
      ['cd x && git push', 'git push'],
      ['git status; git push -u origin HEAD', 'git push'],
      ['true || git clean -fd', 'git clean'],
      ['git diff | git apply', 'git apply'],
      ['echo "$(git stash)"', 'git stash'],
      ['echo `git reset --hard`', 'git reset'],
      ['git -C sub commit -m x', 'git commit'],
      ['git -c user.name=x commit -m x', 'git commit'],
      ['bash -c "git rebase main"', 'git rebase'],
      ['timeout 30 git merge side', 'git merge'],
      ['git checkout main', 'git checkout'],
      ['git switch -c feat/x', 'git switch -c'],
      ['git switch --create feat/x', 'git switch -c'],
      ['npm install left-pad', 'npm install'],
      ['cd app && npm i', 'npm i'],
      ['supabase migration new add_users', 'supabase migration new'],
      ["sed -i 's/a/b/' f.txt", 'sed -i'],
      ["sed -i.bak -e 's/a/b/' f.txt", 'sed -i'],
      ["cat <<'EOF' > f\nmsg\nEOF\ngit push", 'git push'], // after the heredoc's body
      ['cat <<EOF\n$(git push)\nEOF', 'git push'], // an unquoted heredoc runs its $(…)
    ]
    for (const [command, label] of cases) assert.equal(blockedCommand(command), label, command)
    assert.equal(blockedCommand('git push', { shell: 'powershell' }), 'git push')
    assert.equal(blockedCommand("pwsh -Command 'git commit -m x'"), 'git commit')
  })

  test('switch, alias, runner and installer variants', () => {
    const cases = [
      ['git switch --create=feat/x', 'git switch -c'],
      ['git switch --force-create=feat/x', 'git switch -c'],
      ['git switch -fc feat/x', 'git switch -c'],
      ['find . -name x -exec git checkout -- {} \\;', 'git checkout'],
      ['watch git push', 'git push'],
      ['ssh host "git push"', 'git push'],
      ['git submodule foreach --recursive git reset --hard', 'git reset'],
      ['git -c alias.ci=commit ci -m x', 'git commit'],
      ['git -c alias.p="!git push" p', 'git push'],
      ['pnpm install', 'pnpm install'],
      ['pnpm add left-pad', 'pnpm add'],
      ['pnpm --filter web add x', 'pnpm add'],
      ['yarn add x', 'yarn add'],
      ['npm ci', 'npm ci'],
      ['sed --i s/a/b/ f', 'sed -i'],
      ['sed --in-place=.bak s/a/b/ f', 'sed -i'],
    ]
    for (const [command, label] of cases) assert.equal(blockedCommand(command), label, command)
    for (const command of ['pnpm check', 'pnpm -r test', 'npm run build', 'find . -name "*.md"', 'ssh host ls', 'watch -n 5 git status', 'git switch -d HEAD~1'])
      assert.equal(blockedCommand(command), null, command)
  })

  test('a shell reading its script from stdin is matched as text; package runners run their arguments', () => {
    const cases = [
      ["bash <<'EOF'\ngit push\nEOF", 'git push'],
      ['echo "git push" | sh', 'git push'],
      ["cat <<'EOF' | bash -s\nnpm install\nEOF", 'npm install'],
      ['pnpm exec git push', 'git push'],
      ['npm exec -- git commit -m x', 'git commit'],
      ['npx pnpm install', 'pnpm install'],
      ['corepack pnpm add x', 'pnpm add'],
    ]
    for (const [command, label] of cases) assert.equal(blockedCommand(command), label, command)
    for (const command of [
      "cat <<'EOF' | bash\necho hi\nEOF",
      'bash script.sh',
      'find . -name "git push"',
      'npm run update',
      'pnpm run install',
      'pnpm dlx create-vite',
    ])
      assert.equal(blockedCommand(command), null, command)
  })

  test('review of #27: quoting survives runners, nesting past the limit fails closed', () => {
    const cases = [
      ["find . -exec sh -c 'git push' \\;", 'git push'],
      ["pnpm exec sh -c 'git push'", 'git push'],
      ["npx -y sh -c 'npm install'", 'npm install'],
      [`bash -c "bash -c \\"bash -c 'bash -c \\\\\\"git push\\\\\\"'\\""`, 'git push'], // 4 nested levels
      ['bash -c "bash -c \'bash -c \\"bash -c git\\\\ push\\"\'"', 'git push'],
      ['npm -w web install x', 'npm install'],
      ['npm --workspace web i', 'npm i'],
      ['yarn workspace web add x', 'yarn add'],
      ['yarn', 'yarn install'],
      ['git switch -t origin/feat', 'git switch -c'],
      ['git switch --track origin/feat', 'git switch -c'],
      ['git switch --track=direct origin/feat', 'git switch -c'],
    ]
    for (const [command, label] of cases) assert.equal(blockedCommand(command), label, command)
    for (const command of ['constructor x', 'toString', "npx prettier --write 'git push'", 'pnpm -w test', 'yarn --version', 'git switch --no-track main', "find . -exec grep -l 'git push' {} +"])
      assert.equal(blockedCommand(command), null, command)
  })

  test('without guards.mjs next to it, the guard refuses every command (fails closed)', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'orch-'))
    try {
      copyFileSync(new URL('./orchestrator.mjs', import.meta.url), path.join(dir, 'orchestrator.mjs'))
      const lone = await import(pathToFileURL(path.join(dir, 'orchestrator.mjs')).href)
      assert.match(lone.blockedCommand('ls') ?? '', /guards\.mjs is missing/)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the same words as data are allowed: arguments, issue bodies, heredocs', () => {
    for (const command of [
      'grep "git push" notes.md',
      'grep -E "git push|pnpm install" .claude/skills/orchestrate/SKILL.md', // measured as refused before
      'gh issue create --title x --body "worker runs git push and npm install"',
      "gh pr comment 5 --body 'please git rebase main'",
      "python3 - <<'EOF'\nprint('git push')\nEOF", // measured as refused before
      "cat <<'EOF' > brief.md\ngit commit -m x\nsed -i s/a/b/ f\nEOF",
      'echo git push',
      'rg "supabase migration new" docs/',
      "node -e \"console.log('npm install')\"",
    ])
      assert.equal(blockedCommand(command), null, command)
  })

  test('read-only and gh commands stay allowed', () => {
    for (const command of [
      'git status -sb',
      'git log --oneline -5',
      'git diff origin/development...HEAD',
      'git fetch origin',
      'git switch main',
      'git worktree list',
      'gh pr merge 5 --squash',
      'sed -n 1,20p f.txt',
      'node .claude/scripts/worktree.mjs list',
      'pnpm check',
    ])
      assert.equal(blockedCommand(command), null, command)
  })
})

describe('session start: who the session works for', () => {
  const project = '## GitHub\n\n| What | Value |\n\n## Maintainers\n\n| Login | Role | May approve |\n|---|---|---|\n| `owner-one` | owner | everything |\n| `helper-2` | admin | none recorded yet |\n\n## Next\n| `not-me` | x |'

  test('maintainers are the backticked logins of the Maintainers table only', () => {
    assert.deepEqual(maintainers(project), ['owner-one', 'helper-2'])
    assert.deepEqual(maintainers('# no section'), [])
  })

  test('a known login and a git name: one line, with the attribution format', () => {
    const line = identityLine({ login: 'owner-one', gitName: 'Owner One', listed: ['owner-one'] })
    assert.equal(line, 'Person: GitHub `owner-one`, git user.name "Owner One". Record decisions as "Decided by `<login>`, <YYYY-MM-DD>", never a bare @login.')
  })

  test('warnings: not authenticated, not a maintainer, no git name, a stale cache', () => {
    assert.match(identityLine({ login: null, gitName: 'X' }), /GitHub login unknown[\s\S]*Warning: `gh` is not authenticated/)
    assert.match(identityLine({ login: 'stranger', gitName: 'X', listed: ['owner-one'] }), /Warning: `stranger` is not in docs\/agents\/project.md → Maintainers/)
    assert.match(identityLine({ login: 'owner-one', gitName: '' }), /Warning: `git config user.name` is empty/)
    assert.match(identityLine({ login: 'owner-one', stale: true, gitName: 'X' }), /`owner-one` \(cached, GitHub unreachable\)/)
    assert.doesNotMatch(identityLine({ login: 'anyone', gitName: 'X', listed: [] }), /Warning/) // no maintainers recorded yet: no warning
  })
})

describe('session start: the cached GitHub login', () => {
  const T = 1_000_000_000
  const ok = (login) => () => login
  const down = () => {
    throw new Error('offline')
  }
  const cache = { login: 'owner-one', at: T, account: 'A' }

  test('a fresh cache of the same account is used without asking GitHub', () => {
    assert.deepEqual(resolveLogin({ cached: cache, account: 'A', now: T + 60_000, fetch: down }), { login: 'owner-one', stale: false, write: null })
  })

  test('an expired cache asks GitHub, and the answer is cached with its account', () => {
    assert.deepEqual(resolveLogin({ cached: cache, account: 'A', now: T + 11 * 60_000, fetch: ok('owner-one') }), {
      login: 'owner-one',
      stale: false,
      write: { login: 'owner-one', at: T + 11 * 60_000, account: 'A' },
    })
  })

  test('offline, the same account falls back to its cache, marked stale', () => {
    assert.deepEqual(resolveLogin({ cached: cache, account: 'A', now: T + 11 * 60_000, fetch: down }), { login: 'owner-one', stale: true, write: null })
  })

  test('another account never sees the previous login, even within the TTL', () => {
    assert.deepEqual(resolveLogin({ cached: cache, account: 'B', now: T + 60_000, fetch: ok('helper-2') }).login, 'helper-2')
    assert.deepEqual(resolveLogin({ cached: cache, account: 'B', now: T + 60_000, fetch: down }), { login: null, stale: false, write: null })
  })

  test('logged out (no gh account): nobody, whatever the cache says', () => {
    assert.deepEqual(resolveLogin({ cached: cache, account: null, now: T, fetch: ok('owner-one') }), { login: null, stale: false, write: null })
  })
})

describe('session start: the gh account key', () => {
  const hosts = { mtimeMs: 1000, size: 200 }

  test('the hosts file alone, a token alone, both, or nothing', () => {
    assert.equal(accountKey({ hosts, envToken: undefined }), 'hosts:1000:200')
    assert.match(accountKey({ hosts: null, envToken: 'ghp_one' }), /^token:[0-9a-f]{16}$/)
    assert.match(accountKey({ hosts, envToken: 'ghp_one' }), /^token:[0-9a-f]{16}\|hosts:1000:200$/)
    assert.equal(accountKey({ hosts: null, envToken: '' }), null)
  })

  test('switching the environment token changes the key, and the key never holds the token', () => {
    const one = accountKey({ hosts, envToken: 'ghp_one' })
    const two = accountKey({ hosts, envToken: 'ghp_two' })
    assert.notEqual(one, two)
    assert.doesNotMatch(one, /ghp_one/)
    assert.equal(accountKey({ hosts, envToken: 'ghp_one' }), one) // stable for the same token
  })
})
