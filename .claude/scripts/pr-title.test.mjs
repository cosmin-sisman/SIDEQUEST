// Tests for pr-title.mjs: the PR title convention of .claude/policy/git-workflow.md.
// Run: node --test .claude/scripts/
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkTitle, closingIssues, referencedIssues } from './pr-title.mjs'

test('issues come from Closes / Fixes / Refs lines, ascending', () => {
  assert.deepEqual(referencedIssues('## Why\nCloses #12\nRefs #3, #7\nSee #99 too'), [3, 7, 12])
  assert.deepEqual(referencedIssues('Fixes #4 and #5'), [4, 5])
  assert.deepEqual(referencedIssues('nothing here, #8 mentioned only'), [])
})

test('a conventional title with its issues passes', () => {
  assert.deepEqual(checkTitle('feat(auth): add magic link sign-in [#12]', 'Closes #12'), [])
  assert.deepEqual(checkTitle('fix: trim the slug [#3, #7]', 'Closes #7\nRefs #3'), [])
  assert.deepEqual(checkTitle('chore(agents): tidy the rules', 'no issue'), [])
})

test('a missing, extra or unordered suffix fails', () => {
  assert.match(checkTitle('feat(auth): add magic link sign-in', 'Closes #12').join(), /want \[#12\], have no suffix/)
  assert.match(checkTitle('feat(auth): add magic link [#12, #13]', 'Closes #12').join(), /want \[#12\]/)
  assert.match(checkTitle('fix: trim [#7, #3]', 'Closes #3, #7').join(), /ascending/)
})

test('form, case, period and length', () => {
  assert.match(checkTitle('Add sign-in [#1]', 'Closes #1').join(), /type one of/)
  assert.match(checkTitle('feat: Add sign-in [#1]', 'Closes #1').join(), /lowercase/)
  assert.match(checkTitle('feat: add sign-in. [#1]', 'Closes #1').join(), /final period/)
  assert.match(checkTitle(`feat: ${'a'.repeat(70)} [#1]`, 'Closes #1').join(), /limit is 72/)
})

test('releases, the hotfix sync and Dependabot', () => {
  assert.deepEqual(checkTitle(`release-v0.1.0: auth and booking ${'x'.repeat(80)} [#1, #2]`, '- #10 feat: … \nCloses #1\nCloses #2', { release: true }), [])
  assert.deepEqual(checkTitle('release-v1.12.3: hotfix bundle', '', { release: true }), [])
  for (const title of ['release-4: auth', 'release-4.1: auth', 'release-v1.2: auth', 'release-v01.2.3: auth', 'release-v1.2.3:', 'release-v1.2.3-rc.1: auth', 'feat: x'])
    assert.match(checkTitle(title, '', { release: true }).join(), /release-vX\.Y\.Z/, title)
  assert.deepEqual(checkTitle('chore: sync main into development', ''), [])
  assert.deepEqual(checkTitle('build(deps): bump vite from 5 to 6', ''), [])
})

test('only closing keywords count, never Refs', () => {
  assert.deepEqual(closingIssues('Closes #12\nresolved: #3 and #4\nRefs #7\nsee #9'), [3, 12]) // one issue per keyword, as GitHub reads it
  assert.deepEqual(closingIssues('Fixes #5, #3'), [5])
  assert.deepEqual(closingIssues('Closes org/repo#28 and closes https://github.com/org/repo/issues/29', 'org/repo'), [28, 29])
  assert.deepEqual(closingIssues('Closes other/repo#28', 'org/repo'), [])
  assert.deepEqual(closingIssues('Refs #7'), [])
})
