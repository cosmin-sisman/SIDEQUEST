// Tests for worktree.mjs's guard on `new --issue` (git-workflow.md → Tickets): a branch links the
// part it works on, never a parent with open sub-issues. Stub issues, no GitHub calls.
// Run: node --test .claude/scripts/
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { partsGuard, setupScriptOf } from './worktree.mjs'

test('an issue with open sub-issues is refused, naming them', () => {
  const guard = partsGuard({
    number: 120,
    body: 'Securitate de la A la Z.',
    subIssues: [
      { number: 143, state: 'OPEN', title: 'Matricea de permisiuni' },
      { number: 30, state: 'CLOSED', title: 'Done already' },
    ],
  })
  assert.equal(guard.refuse, true)
  assert.match(guard.message, /#143 \(Matricea de permisiuni\)/)
  assert.doesNotMatch(guard.message, /#30/)
})

test('a body that says it comes in parts warns, in Romanian or English', () => {
  for (const body of ['Rularea inițială, în câteva PR-uri pe zone.', 'Partea 2 urmează.', 'Done in several PRs, area by area.'])
    assert.ok(partsGuard({ number: 125, body, subIssues: [] }).warning, body)
})

test('an ordinary issue, or one whose sub-issues are all closed, passes quietly', () => {
  assert.deepEqual(partsGuard({ number: 140, body: 'Bugete și măsurători.', subIssues: [] }), { refuse: false })
  assert.deepEqual(partsGuard({ number: 97, body: 'API v1.', subIssues: [{ number: 98, state: 'CLOSED', title: 'x' }] }), { refuse: false })
})

test('words that only contain "part" are not parts', () => {
  assert.deepEqual(partsGuard({ number: 1, body: 'The particle department, apart from that.', subIssues: [] }), { refuse: false })
})

test('a new worktree runs the project\'s worktree:setup only when package.json has one', () => {
  assert.equal(setupScriptOf(JSON.stringify({ scripts: { 'worktree:setup': 'pnpm install && pnpm local:key' } })), 'worktree:setup')
  assert.equal(setupScriptOf(JSON.stringify({ scripts: { test: 'vitest' } })), null)
  assert.equal(setupScriptOf(JSON.stringify({ scripts: { 'worktree:setup': '  ' } })), null)
  assert.equal(setupScriptOf(JSON.stringify({})), null)
  assert.equal(setupScriptOf('not json'), null)
})
