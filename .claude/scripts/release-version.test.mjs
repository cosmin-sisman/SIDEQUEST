// Tests for release-version.mjs: the next semver tag (.claude/policy/git-workflow.md → Releases).
//   node --test .claude/scripts/
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { latestVersion, nextVersion, parseVersion } from './release-version.mjs'

test('no tag yet: the first release is v0.1.0, the go-live v1.0.0, and a hotfix has nothing to fix', () => {
  assert.equal(nextVersion([]), 'v0.1.0')
  assert.equal(nextVersion([], 'major'), 'v1.0.0')
  assert.throws(() => nextVersion([], 'hotfix'), /nothing in production/)
})

test('before launch, each release bumps MINOR and resets PATCH; a hotfix bumps PATCH', () => {
  assert.equal(nextVersion(['v0.1.0']), 'v0.2.0')
  assert.equal(nextVersion(['v0.1.0', 'v0.1.1']), 'v0.2.0')
  assert.equal(nextVersion(['v0.1.0', 'v0.1.1'], 'hotfix'), 'v0.1.2')
  assert.equal(nextVersion(['v0.3.0'], 'major'), 'v1.0.0')
})

test('after launch the same rules hold; --major is the next MAJOR', () => {
  assert.equal(nextVersion(['v1.0.0']), 'v1.1.0')
  assert.equal(nextVersion(['v1.4.2'], 'hotfix'), 'v1.4.3')
  assert.equal(nextVersion(['v1.4.2'], 'major'), 'v2.0.0')
})

test('the latest is by version, not by name or order', () => {
  assert.deepEqual(latestVersion(['v0.10.0', 'v0.9.0', 'v0.2.0']), { major: 0, minor: 10, patch: 0 })
  assert.equal(nextVersion(['v0.9.0', 'v0.10.0']), 'v0.11.0')
})

test('tags that are not strict vX.Y.Z are ignored', () => {
  for (const tag of ['release-4', 'release-4.1', 'v1.2', 'v1.2.3-rc.1', '1.2.3', 'v01.2.3', ' v1.2.3x']) assert.equal(parseVersion(tag), null, tag)
  assert.equal(nextVersion(['release-4', 'v1.2']), 'v0.1.0')
})
