#!/usr/bin/env node
// The weekly triage's candidates (.claude/skills/orchestrate/triage.md): the open issues worth a look, for the orchestrator to
// judge. It lists, it never changes an issue.
//
//   node .claude/scripts/triage-candidates.mjs [--stale-days 14] [--owner-days 7]
//
// - stale: no activity for --stale-days (default 14);
// - similar titles: pairs whose title words overlap (Jaccard ≥ 0.5, the zone prefix and short
//   words left out): a possible duplicate or merge;
// - missing metadata: no milestone, or no Priority;
// - waiting for the owner: `needs-owner` with no activity for --owner-days (default 7).
import { execFileSync } from 'node:child_process'
import { fieldValues } from './gh-meta.mjs'
import { isMain } from './shared.mjs'

const DAY = 24 * 60 * 60 * 1000

/** A GraphQL issue node, reduced to what the triage looks at. */
export function normalizeIssue(node) {
  return {
    number: node.number,
    title: node.title,
    updatedAt: node.updatedAt,
    milestone: node.milestone?.title ?? null,
    labels: (node.labels?.nodes ?? []).map((l) => l.name),
    priority: fieldValues(node.issueFieldValues?.nodes).Priority ?? null,
  }
}

/** The days since `iso`, rounded down. */
export const daysSince = (iso, now) => Math.floor((now - new Date(iso).getTime()) / DAY)

/** The issues with no activity for `days` or more, the oldest first. */
export function stale(issues, now, days) {
  return issues
    .map((i) => ({ ...i, idle: daysSince(i.updatedAt, now) }))
    .filter((i) => i.idle >= days)
    .sort((a, b) => b.idle - a.idle)
}

/** A title's words: lowercase, diacritics folded, the zone prefix (`Zonă:`) and short words left out. */
export function titleWords(title) {
  const text = title.includes(':') ? title.slice(title.indexOf(':') + 1) : title
  return new Set(
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 3),
  )
}

/** How much two sets overlap: shared words over all words (Jaccard). */
export function overlap(a, b) {
  if (!a.size || !b.size) return 0
  let shared = 0
  for (const w of a) if (b.has(w)) shared += 1
  return shared / (a.size + b.size - shared)
}

/** The pairs of issues whose titles overlap at least `threshold`, the closest first. */
export function similarTitles(issues, threshold = 0.5) {
  const words = issues.map((i) => ({ issue: i, words: titleWords(i.title) }))
  const pairs = []
  for (let x = 0; x < words.length; x++)
    for (let y = x + 1; y < words.length; y++) {
      const score = overlap(words[x].words, words[y].words)
      if (score >= threshold) pairs.push({ a: words[x].issue, b: words[y].issue, score })
    }
  return pairs.sort((p, q) => q.score - p.score)
}

/** The issues with no milestone or no Priority, with what each lacks. */
export function missingMetadata(issues) {
  return issues
    .map((i) => ({ ...i, lacks: [!i.milestone && 'milestone', !i.priority && 'Priority'].filter(Boolean) }))
    .filter((i) => i.lacks.length)
}

/** The `needs-owner` issues with no activity for `days` or more, the oldest first. */
export const waitingForOwner = (issues, now, days) =>
  stale(
    issues.filter((i) => i.labels.includes('needs-owner')),
    now,
    days,
  )

/** The candidates as Markdown: the triage report's raw material, not the report. */
export function render({ staleIssues, pairs, missing, owner }, { staleDays, ownerDays }) {
  const line = (i, extra = '') => `- #${i.number} ${i.title}${extra}`
  const section = (title, rows) => [`### ${title} (${rows.length})`, '', ...(rows.length ? rows : ['- none']), '']
  return [
    ...section(`No activity for ${staleDays}+ days`, staleIssues.map((i) => line(i, ` (${i.idle} days)`))),
    ...section('Similar titles', pairs.map((p) => `- #${p.a.number} and #${p.b.number} (${Math.round(p.score * 100)}%): ${p.a.title} · ${p.b.title}`)),
    ...section('No milestone or no Priority', missing.map((i) => line(i, ` (no ${i.lacks.join(', no ')})`))),
    ...section(`needs-owner waiting ${ownerDays}+ days`, owner.map((i) => line(i, ` (${i.idle} days)`))),
  ].join('\n')
}

const QUERY = `query($owner: String!, $repo: String!, $after: String) {
  repository(owner: $owner, name: $repo) {
    issues(first: 100, after: $after, states: OPEN) {
      pageInfo { hasNextPage endCursor }
      nodes { number title updatedAt milestone { title } labels(first: 30) { nodes { name } }
        issueFieldValues(first: 20) { nodes { ... on IssueFieldSingleSelectValue { name field { ... on IssueFieldCommon { name } } } } } }
    }
  }
}`

/** Every open issue of the current repository, through `gh api graphql`. */
function openIssues(run = (args, input) => execFileSync('gh', args, { input, encoding: 'utf8' })) {
  const [owner, repo] = run(['repo', 'view', '--json', 'nameWithOwner', '--jq', '.nameWithOwner']).trim().split('/')
  const out = []
  let after = null
  for (;;) {
    const page = JSON.parse(run(['api', 'graphql', '--input', '-'], JSON.stringify({ query: QUERY, variables: { owner, repo, after } })))
    if (page.errors?.length) throw new Error(page.errors.map((e) => e.message).join('; '))
    const { nodes, pageInfo } = page.data.repository.issues
    out.push(...nodes.map(normalizeIssue))
    if (!pageInfo.hasNextPage) return out
    after = pageInfo.endCursor
  }
}

export function parse(argv) {
  const opts = { staleDays: 14, ownerDays: 7 }
  for (let i = 0; i < argv.length; i++) {
    const value = Number(argv[i + 1])
    if (argv[i] === '--stale-days' && value > 0) opts.staleDays = value
    else if (argv[i] === '--owner-days' && value > 0) opts.ownerDays = value
    else throw new Error(`usage: triage-candidates.mjs [--stale-days N] [--owner-days N] (got ${argv[i]})`)
    i += 1
  }
  return opts
}

function main(argv) {
  const opts = parse(argv)
  const issues = openIssues()
  const now = Date.now()
  console.log(`${issues.length} open issues\n`)
  console.log(
    render(
      {
        staleIssues: stale(issues, now, opts.staleDays),
        pairs: similarTitles(issues),
        missing: missingMetadata(issues),
        owner: waitingForOwner(issues, now, opts.ownerDays),
      },
      opts,
    ),
  )
  return 0
}

if (isMain(import.meta.url)) process.exitCode = main(process.argv.slice(2))
