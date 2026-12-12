// `node --test .claude/scripts/`: the weekly triage's candidates, from fixed issues.
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { missingMetadata, normalizeIssue, overlap, parse, render, similarTitles, stale, titleWords, waitingForOwner } from './triage-candidates.mjs'

const NOW = Date.parse('2026-11-29T12:00:00Z')
const ago = (days) => new Date(NOW - days * 24 * 60 * 60 * 1000).toISOString()
const issue = (number, title, over = {}) => ({ number, title, updatedAt: ago(1), milestone: 'Faza 0', labels: [], priority: 'Medium', ...over })

describe('the triage candidates', () => {
  test('a GraphQL node: its milestone, labels and Priority', () => {
    const node = {
      number: 7,
      title: 'Contacte: x',
      updatedAt: ago(3),
      milestone: { title: 'Faza 1' },
      labels: { nodes: [{ name: 'needs-owner' }] },
      issueFieldValues: { nodes: [{ name: 'High', field: { name: 'Priority' } }, { name: 'Low', field: { name: 'Effort' } }] },
    }
    assert.deepEqual(normalizeIssue(node), { number: 7, title: 'Contacte: x', updatedAt: ago(3), milestone: 'Faza 1', labels: ['needs-owner'], priority: 'High' })
    assert.equal(normalizeIssue({ ...node, milestone: null, issueFieldValues: { nodes: [] } }).priority, null)
  })

  test('stale: idle for the given days or more, the oldest first', () => {
    const issues = [issue(1, 'a', { updatedAt: ago(20) }), issue(2, 'b', { updatedAt: ago(13) }), issue(3, 'c', { updatedAt: ago(40) })]
    assert.deepEqual(
      stale(issues, NOW, 14).map((i) => [i.number, i.idle]),
      [
        [3, 40],
        [1, 20],
      ],
    )
  })

  test('title words: the zone prefix, short words and diacritics left out', () => {
    assert.deepEqual([...titleWords('Contacte: ștergerea automată după „nu contacta”')], ['stergerea', 'automata', 'dupa', 'contacta'])
    assert.equal(overlap(new Set(['a']), new Set()), 0)
    assert.equal(overlap(new Set(['import', 'fisier']), new Set(['import', 'fisier', 'leads'])), 2 / 3)
  })

  test('similar titles: the close pairs, the closest first; a different zone with the same words still pairs', () => {
    const issues = [
      issue(10, 'Lead-uri: importul istoricului din aplicația veche'),
      issue(11, 'Contacte: importul istoricului din aplicația veche, cu curățare'),
      issue(12, 'Auth: moduri de autentificare noi'),
    ]
    const pairs = similarTitles(issues)
    assert.deepEqual(
      pairs.map((p) => [p.a.number, p.b.number]),
      [[10, 11]],
    )
    assert.ok(pairs[0].score >= 0.5)
    assert.deepEqual(similarTitles(issues, 0.99), [])
  })

  test('missing metadata: no milestone, no Priority, or both', () => {
    const issues = [issue(1, 'a'), issue(2, 'b', { milestone: null }), issue(3, 'c', { priority: null, milestone: null })]
    assert.deepEqual(
      missingMetadata(issues).map((i) => [i.number, i.lacks]),
      [
        [2, ['milestone']],
        [3, ['milestone', 'Priority']],
      ],
    )
  })

  test('waiting for the owner: needs-owner and idle for the given days', () => {
    const issues = [
      issue(1, 'a', { labels: ['needs-owner'], updatedAt: ago(9) }),
      issue(2, 'b', { labels: ['needs-owner'], updatedAt: ago(2) }),
      issue(3, 'c', { updatedAt: ago(30) }),
    ]
    assert.deepEqual(
      waitingForOwner(issues, NOW, 7).map((i) => i.number),
      [1],
    )
  })

  test('the report: one section per kind, "none" when empty', () => {
    const text = render(
      { staleIssues: [{ ...issue(1, 'Old one'), idle: 30 }], pairs: [], missing: [], owner: [] },
      { staleDays: 14, ownerDays: 7 },
    )
    assert.match(text, /### No activity for 14\+ days \(1\)\n\n- #1 Old one \(30 days\)/)
    assert.match(text, /### Similar titles \(0\)\n\n- none/)
  })

  test('the options, and a wrong one refused', () => {
    assert.deepEqual(parse([]), { staleDays: 14, ownerDays: 7 })
    assert.deepEqual(parse(['--stale-days', '30', '--owner-days', '3']), { staleDays: 30, ownerDays: 3 })
    assert.throws(() => parse(['--stale-days', 'x']), /usage/)
    assert.throws(() => parse(['--close']), /usage/)
  })
})
