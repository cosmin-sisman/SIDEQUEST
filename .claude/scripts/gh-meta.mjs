#!/usr/bin/env node
// The GitHub metadata of issues and pull requests, in one place, so the skills never copy
// GraphQL IDs. It uses only what GitHub has natively: the Issue Type, the organization's
// issue fields (Priority, Effort, Start date, Target date), milestone, assignee, the parent
// (sub-issue), "blocked by", and the Project board's Status. A PR gets its assignee, a type
// label, the milestone of the issue it closes, and its board Status. (Issue fields exist only
// on issues: GitHub refuses them on a PR.)
//
//   node .claude/scripts/gh-meta.mjs setup
//       add the issue fields to the board as columns, create the PR type labels, and create or
//       update the board views (VIEWS), printing what only the UI can set (idempotent)
//   node .claude/scripts/gh-meta.mjs issue <n> [--type Task|Bug|Feature]
//       [--priority Urgent|High|Medium|Low] [--effort High|Medium|Low] [--start YYYY-MM-DD]
//       [--target YYYY-MM-DD] [--milestone "<title>"] [--parent <n>]
//       [--blocked-by <n>[,<m>]]
//       complete an issue: what is given is set, the rest is kept (/ticket, /to-tickets)
//   node .claude/scripts/gh-meta.mjs status <n> "<Todo|In progress|In review|Done>"
//       put an issue or PR on the board with that Status; `In progress` also fills an
//       issue's empty Start date with today (/new-branch, /ship)
//   node .claude/scripts/gh-meta.mjs pr <N>
//       complete a PR from the issue under its `Closes #n`, and move both to In review (/pr)
//   node .claude/scripts/gh-meta.mjs check <n>
//       list what an issue or PR is missing (exit 1), and warnings that never fail; for a PR also
//       its unchecked boxes (/ship)
//
//   exit 0: done, nothing missing. 1: something is missing or a value is invalid, the
//   message says what. 2: could not run (bad arguments, gh failed): fix the call.
//
// The board is the one Project linked to the repository. Fields, options and types are looked
// up by name on every run, so no ID is stored anywhere.
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { closingIssues, referencedIssues, TYPES } from './pr-title.mjs'
import { isMain } from './shared.mjs'

/** The organization's issue fields, by flag. `required` ones are checked by `check` when the org has them. */
export const FIELDS = {
  priority: { name: 'Priority', required: true },
  effort: { name: 'Effort', required: true },
  start: { name: 'Start date', date: true },
  target: { name: 'Target date', date: true },
}
const STATUS = 'Status'

/**
 * The board's views, created or updated by `setup` (by name). The API sets the layout, the filter
 * and the visible columns; `clicks` lists what only the UI can set (grouping, the board's column
 * field, the roadmap's dates, the sub-issue hierarchy).
 */
export const VIEWS = [
  {
    name: 'Overview',
    layout: 'TABLE_LAYOUT',
    filter: 'is:issue',
    fields: ['Title', 'Status', 'Priority', 'Effort', 'Assignees', 'Linked pull requests', 'Parent issue', 'Sub-issues progress', 'Milestone', 'Start date', 'Target date', 'Labels'],
    clicks: [
      'Group by: Milestone',
      'View options → Show hierarchy: off, so sub-issues are rows of their own (the Parent issue column names the epic) instead of being folded under a collapsed epic',
      'add the Type column (Fields → Type) when the board offers it',
    ],
  },
  { name: 'Board', layout: 'BOARD_LAYOUT', filter: 'is:issue', fields: ['Title', 'Assignees', 'Priority', 'Effort', 'Linked pull requests', 'Milestone'], clicks: ['Column by: Status'] },
  {
    name: 'Pull requests',
    layout: 'TABLE_LAYOUT',
    filter: 'is:pr',
    fields: ['Title', 'Status', 'Assignees', 'Labels', 'Milestone', 'Linked pull requests', 'Reviewers'],
    clicks: ['Sort by: Updated, descending'],
  },
  // A roadmap takes no visible columns through the API (measured: "Roadmap views do not support visible fields").
  { name: 'Roadmap', layout: 'ROADMAP_LAYOUT', filter: 'is:issue', fields: [], clicks: ['Dates: Start date → Target date', 'Group by: Milestone'] },
]

/**
 * What `setup` does for one view: { action: 'create' | 'update' | 'ok', fieldIds, missingFields }.
 * `view`: an entry of VIEWS. `boardFields`: [{ id, name }]. `existing`: the board's views, with
 * their filter and visible field ids.
 */
export function viewPlan(view, boardFields, existing) {
  const fieldIds = view.fields.map((n) => boardFields.find((f) => f.name === n)?.id).filter(Boolean)
  const missingFields = view.fields.filter((n) => !boardFields.some((f) => f.name === n))
  const have = existing.find((v) => v.name === view.name)
  if (!have) return { action: 'create', fieldIds, missingFields }
  // GitHub keeps the columns in the board's field order, whatever order they were sent in: compare as sets.
  const sameFields = !view.fields.length || (have.fieldIds.length === fieldIds.length && fieldIds.every((id) => have.fieldIds.includes(id)))
  const same = have.layout === view.layout && have.filter === view.filter && sameFields
  return { action: same ? 'ok' : 'update', id: have.id, fieldIds, missingFields }
}

/** PR type labels, by Conventional Commit type; every other type is `chore`. Issues use the native Issue Type instead. */
const PR_LABELS = {
  enhancement: { color: 'a2eeef', description: 'New feature or request', type: 'feat' }, // GitHub's default labels, except chore
  bug: { color: 'd73a4a', description: "Something isn't working", type: 'fix' },
  documentation: { color: '0075ca', description: 'Improvements or additions to documentation', type: 'docs' },
  chore: { color: 'ededed', description: 'Maintenance: tooling, dependencies, configuration' },
}
/** Labels that carried the type before Issue Types; an issue must not keep them. */
const TYPE_LABELS = Object.keys(PR_LABELS)

/** The type label of a PR, from its Conventional Commit title; null when the title isn't one. */
export function prLabel(title) {
  const type = String(title ?? '').match(/^([a-z]+)(\([^)]*\))?!?:/)?.[1]
  if (!TYPES.includes(type)) return null
  return Object.entries(PR_LABELS).find(([, l]) => l.type === type)?.[0] ?? 'chore'
}

/** The option of a single-select field whose name is `value`, ignoring case; else a Problem listing the options. */
export function resolveOption(field, value) {
  const hit = field.options.find((o) => o.name.toLowerCase() === String(value).trim().toLowerCase())
  if (!hit) throw new Problem(`${field.name}: "${value}" is not an option; use one of ${field.options.map((o) => `"${o.name}"`).join(', ')}`)
  return hit
}

/** The unchecked task-list items of a body, outside HTML comments and fenced code. */
export const uncheckedBoxes = (body) =>
  String(body ?? '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[^\n]*$/gm, '')
    .split('\n')
    .filter((l) => /^\s*[-*+] \[ \] /.test(l))
    .map((l) => l.replace(/^\s*[-*+] \[ \] /, '').trim())

/** Field values (board item or issue fields) as { fieldName: value }. */
export function fieldValues(nodes) {
  const out = {}
  for (const v of nodes ?? []) if (v?.field?.name) out[v.field.name] = v.name ?? v.date ?? v.value
  return out
}

/**
 * A GraphQL issue or PR node, reduced to what the rules look at. `projectId` picks the board item;
 * `repo` (`owner/name`) keeps only the closing issues of this repository.
 */
export function normalize(node, projectId, repo) {
  const linked = (node.closingIssuesReferences?.nodes ?? []).filter((i) => i.repository?.nameWithOwner === repo).map((i) => i.number)
  const item = node.projectItems?.nodes?.find((i) => i.project?.id === projectId) ?? null
  return {
    kind: node.__typename,
    id: node.id,
    number: node.number,
    state: node.state,
    title: node.title,
    body: node.body ?? '',
    type: node.issueType?.name ?? null,
    fields: fieldValues(node.issueFieldValues?.nodes),
    milestone: node.milestone ? { id: node.milestone.id, title: node.milestone.title } : null,
    assignees: (node.assignees?.nodes ?? []).map((a) => a.login),
    labels: (node.labels?.nodes ?? []).map((l) => l.name),
    labelIds: Object.fromEntries((node.labels?.nodes ?? []).map((l) => [l.name, l.id])),
    parent: node.parent?.number ?? null,
    blockedBy: (node.blockedBy?.nodes ?? []).map((i) => i.number),
    openBlockers: (node.blockedBy?.nodes ?? []).filter((i) => i.state === 'OPEN').map((i) => i.number),
    author: node.author ? { id: node.author.id ?? null, login: node.author.login } : null,
    // What the PR closes is what its body says (Closes, Fixes, Resolves), never a `Refs`. GitHub's
    // own list (`linked`) also holds an issue whose linked branch the PR comes from: it closes that
    // issue on merge even when the body only refs it, so `missing` flags the difference.
    closes: node.__typename === 'PullRequest' ? closingIssues(node.body, repo) : [],
    refs: node.__typename === 'PullRequest' ? referencedIssues(node.body).filter((i) => !closingIssues(node.body, repo).includes(i)) : [],
    linked: [...linked].sort((a, b) => a - b),
    stateReason: node.stateReason ?? null,
    comments: (node.comments?.nodes ?? []).map((c) => c.body ?? ''),
    // The merged PRs of this repository that closed it: an unmerged or a foreign PR doesn't count.
    closedBy: (node.closedByPullRequestsReferences?.nodes ?? []).filter((p) => p.merged && p.repository?.nameWithOwner === repo).map((p) => p.number),
    item: item && { id: item.id, values: fieldValues(item.fieldValues?.nodes) },
  }
}

/** The labels of a question for the owner (docs/agents/triage-labels.md). */
const QUESTION_LABELS = ['needs-owner', 'question']
/**
 * How the orchestrator's comment starts when it closes an answered question with nothing to build:
 * where the answers went (a spec, an ADR, new tickets) follows. The comment is Romanian, as
 * issues are.
 */
export const ANSWERS_APPLIED = 'Răspunsurile au intrat în:' // english-check: allow — the marker a Romanian issue comment starts with

/**
 * What `s` (a normalized issue or PR) is missing, as { problems, unchecked, warnings }. Warnings
 * never fail a check: a PR that only refs its issue, an issue closed without a PR, a question
 * closed before its answers were applied. For a PR, `issue`
 * is the normalized issue it closes. `typed`: the repo has Issue Types. `issueFields`: the
 * names of the organization's issue fields.
 */
export function missing(s, { issue = null, typed = true, issueFields = Object.values(FIELDS).map((f) => f.name) } = {}) {
  const problems = []
  if (!s.assignees.length) problems.push('no assignee')
  if (!s.item) problems.push('not on the Project board')
  else if (!s.item.values[STATUS]) problems.push('no board Status')
  if (s.kind === 'Issue') {
    if (typed && !s.type) problems.push('no Issue Type (Task, Bug or Feature)')
    if (!s.milestone) problems.push('no milestone')
    for (const f of Object.values(FIELDS)) if (f.required && issueFields.includes(f.name) && !s.fields[f.name]) problems.push(`no ${f.name}`)
    const stale = s.labels.filter((l) => TYPE_LABELS.includes(l))
    if (typed && stale.length) problems.push(`type label ${stale.join(', ')}: the Issue Type replaces it, remove the label`)
    const warnings = []
    // Closed as done with no PR behind it: its Linked pull requests column stays empty. A won't-do
    // (not planned) is exempt, and so is one the orchestrator closed saying where its answers went.
    const applied = (s.comments ?? []).some((c) => c.trimStart().startsWith(ANSWERS_APPLIED))
    if (s.state === 'CLOSED' && s.stateReason === 'COMPLETED' && !s.closedBy.length && !applied)
      warnings.push(
        s.labels.some((l) => QUESTION_LABELS.includes(l))
          ? `a question closed before its answers were applied: it stays open until the PR that applies them closes it, or the orchestrator closes it with a comment that starts "${ANSWERS_APPLIED}" (docs/agents/triage-labels.md); reopen it`
          : 'closed with no PR that closed it: its Linked pull requests column stays empty (link the PR, or close it as not planned if no code was needed)',
      )
    return { problems, unchecked: [], warnings }
  }
  if (s.author?.id && !s.assignees.includes(s.author.login)) problems.push(`the author ${s.author.login} is not an assignee`)
  if (s.state === 'OPEN' && s.item?.values[STATUS] && s.item.values[STATUS] !== 'In review') problems.push(`board Status ${s.item.values[STATUS]}, an open PR is In review`)
  const want = prLabel(s.title)
  if (!want) problems.push('the title is not a Conventional Commit, so it has no type label')
  else if (!s.labels.includes(want)) problems.push(`no type label "${want}" (from the title)`)
  if (!s.closes.length && !s.refs.length) problems.push('names no issue: the body needs `Closes #N`, or `Refs #N` when the issue stays open')
  for (const n of s.linked.filter((i) => !s.closes.includes(i)))
    problems.push(
      `GitHub will close #${n} on merge (the PR comes from a branch linked to it), but the body doesn't close it: write \`Closes #${n}\`, or remove the link in the PR's Development panel`,
    )
  if (!s.milestone) problems.push(`no milestone (the issue's${issue?.milestone ? `: "${issue.milestone.title}"` : ', and the issue has none'})`)
  else if (issue && s.milestone.title !== issue.milestone?.title)
    problems.push(`milestone "${s.milestone.title}", the issue's is ${issue.milestone ? `"${issue.milestone.title}"` : 'not set'}`)
  const warnings = !s.closes.length && s.refs.length ? [`closes no issue, it only refs ${s.refs.map((r) => `#${r}`).join(', ')}: fine for work on an issue that stays open`] : []
  return { problems, unchecked: uncheckedBoxes(s.body), warnings }
}

/** A user-facing failure (exit 1), as opposed to gh failing (exit 2). */
export class Problem extends Error {}

const NAMED = `field { ... on ProjectV2FieldCommon { name } }`
const ITEM = `id project { id } fieldValues(first: 30) { nodes {
  ... on ProjectV2ItemFieldSingleSelectValue { name ${NAMED} } ... on ProjectV2ItemFieldDateValue { date ${NAMED} } } }`
const ISSUE_FIELD = `field { ... on IssueFieldCommon { name } }`
const COMMON = `id number state title body milestone { id title } assignees(first: 10) { nodes { login } } labels(first: 30) { nodes { id name } }
  projectItems(first: 10) { nodes { ${ITEM} } }`
const NODE = `__typename
  ... on Issue { ${COMMON} stateReason issueType { name } parent { number } blockedBy(first: 30) { nodes { number state } }
    comments(last: 30) { nodes { body } }
    closedByPullRequestsReferences(first: 10, includeClosedPrs: true) { nodes { number merged repository { nameWithOwner } } }
    issueFieldValues(first: 20) { nodes { ... on IssueFieldSingleSelectValue { name ${ISSUE_FIELD} } ... on IssueFieldDateValue { value ${ISSUE_FIELD} } } } }
  ... on PullRequest { ${COMMON} author { login ... on User { id } } closingIssuesReferences(first: 10) { nodes { number repository { nameWithOwner } } } }`

/** The live GitHub side, through `gh api graphql`. */
export function github(run = (args, input) => execFileSync('gh', args, { input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] })) {
  const gql = (query, variables = {}) => {
    const out = JSON.parse(run(['api', 'graphql', '--input', '-'], JSON.stringify({ query, variables })))
    if (out.errors?.length) throw new Error(out.errors.map((e) => e.message).join('; '))
    return out.data
  }
  const [owner, repo] = run(['repo', 'view', '--json', 'nameWithOwner', '--jq', '.nameWithOwner']).trim().split('/')
  const ctx = gql(
    `query($owner: String!, $repo: String!) { viewer { id login } repository(owner: $owner, name: $repo) { id
      issueTypes(first: 20) { nodes { id name } }
      issueFields(first: 50) { nodes { ... on IssueFieldCommon { name dataType } ... on IssueFieldSingleSelect { id options { id name } } ... on IssueFieldDate { id } } }
      projectsV2(first: 5) { nodes { id number title
        views(first: 30) { nodes { id name layout filter fields(first: 50) { nodes { ... on ProjectV2FieldCommon { id } } } } }
        fields(first: 50) { nodes {
        ... on ProjectV2FieldCommon { id name dataType } ... on ProjectV2SingleSelectField { options { id name } } } } } } } }`,
    { owner, repo },
  )
  const r = ctx.repository
  const boards = r.projectsV2.nodes
  if (boards.length !== 1) throw new Problem(`the repository must be linked to exactly one Project board, it has ${boards.length}`)
  const board = boards[0]
  const issueFields = r.issueFields?.nodes?.filter((f) => f.id) ?? []
  return {
    owner,
    repo,
    viewer: ctx.viewer,
    repositoryId: r.id,
    board,
    boardField: (name) => board.fields.nodes.find((f) => f.name === name) ?? null,
    issueFields,
    issueField: (name) => issueFields.find((f) => f.name === name) ?? null,
    types: r.issueTypes?.nodes ?? [],
    gql,
    fetch(n) {
      const node = gql(`query($owner: String!, $repo: String!, $n: Int!) { repository(owner: $owner, name: $repo) { issueOrPullRequest(number: $n) { ${NODE} } } }`, {
        owner,
        repo,
        n,
      }).repository.issueOrPullRequest
      if (!node) throw new Problem(`#${n} does not exist in ${owner}/${repo}`)
      return normalize(node, board.id, `${owner}/${repo}`)
    },
    milestone(title) {
      const all = gql(`query($owner: String!, $repo: String!) { repository(owner: $owner, name: $repo) { milestones(first: 50, states: OPEN) { nodes { id title } } } }`, {
        owner,
        repo,
      }).repository.milestones.nodes
      const hit = all.find((m) => m.title === title)
      if (!hit) throw new Problem(`no open milestone "${title}"; open ones: ${all.map((m) => `"${m.title}"`).join(', ')}`)
      return hit
    },
    label(name) {
      return gql(`query($owner: String!, $repo: String!, $name: String!) { repository(owner: $owner, name: $repo) { label(name: $name) { id } } }`, { owner, repo, name }).repository.label
    },
  }
}

const today = () => new Date().toLocaleDateString('sv-SE') // YYYY-MM-DD in the local time zone

/** The Status option `status` names; a Problem when the board lacks the field or the option. */
function statusOption(gh, status) {
  const field = gh.boardField(STATUS)
  if (!field) throw new Problem(`the board has no "${STATUS}" field`)
  return { field, option: resolveOption(field, status) }
}

/**
 * Refuse a Status move GitHub would turn into a reopen: a closed issue, or a closed or merged PR,
 * may only go to Done. (Measured: moving a closed issue's Status out of Done reopens it.)
 */
export function checkStatusMove(s, statusName) {
  if (s.state !== 'OPEN' && statusName !== 'Done')
    throw new Problem(`#${s.number} is ${String(s.state).toLowerCase()}: its Status can only be Done, since GitHub reopens a closed issue whose Status leaves Done`)
}

/** The Status option for moving `s`, validated by checkStatusMove. */
function statusFor(gh, s, status) {
  const st = statusOption(gh, status)
  checkStatusMove(s, st.option.name)
  return st
}

/**
 * The board item of `s`, adding `s` to the board when it isn't there. A board workflow (such as
 * "Auto-add sub-issues to project", fired by `addSubIssue`) can add it between our read and our
 * add; GitHub then answers "Content already exists in this project", and we use that item.
 */
export function boardItemId(gh, s) {
  if (s.item) return s.item.id
  try {
    return gh.gql(`mutation($p: ID!, $c: ID!) { addProjectV2ItemById(input: { projectId: $p, contentId: $c }) { item { id } } }`, { p: gh.board.id, c: s.id })
      .addProjectV2ItemById.item.id
  } catch (e) {
    if (!/already exists/i.test(e.message)) throw e
    const item = gh.fetch(s.number).item
    if (!item) throw e
    return item.id
  }
}

/** Put `s` on the board (if it isn't) and set the resolved Status. */
function setStatus(gh, s, { field, option }) {
  if (s.item?.values[STATUS] === option.name) return
  const itemId = boardItemId(gh, s)
  gh.gql(
    `mutation($p: ID!, $i: ID!, $f: ID!, $o: String!) { updateProjectV2ItemFieldValue(input: { projectId: $p, itemId: $i, fieldId: $f, value: { singleSelectOptionId: $o } }) { clientMutationId } }`,
    { p: gh.board.id, i: itemId, f: field.id, o: option.id },
  )
}

/**
 * The issue-field inputs that set `values` ({ fieldName: value }) where they differ. Validates
 * every value; a field the organization lacks is skipped with a note.
 */
function planIssueFields(gh, s, values) {
  const inputs = []
  for (const [name, value] of Object.entries(values)) {
    if (value == null) continue
    const f = gh.issueField(name)
    if (!f) {
      console.log(`note: the organization has no issue field "${name}", skipped`)
      continue
    }
    if (f.dataType === 'DATE') {
      if (s.fields[name] !== value) inputs.push({ fieldId: f.id, dateValue: value })
    } else {
      const o = resolveOption(f, value)
      if (s.fields[name] !== o.name) inputs.push({ fieldId: f.id, singleSelectOptionId: o.id })
    }
  }
  return inputs
}

function applyIssueFields(gh, s, inputs) {
  if (inputs.length)
    gh.gql(`mutation($i: ID!, $f: [IssueFieldCreateOrUpdateInput!]!) { setIssueFieldValue(input: { issueId: $i, issueFields: $f }) { clientMutationId } }`, { i: s.id, f: inputs })
}

/** The issue fields to set when `s` moves to `statusName`: work starting fills an empty Start date. */
const startFields = (s, statusName, given = {}) =>
  s.kind === 'Issue' && statusName === 'In progress' && !s.fields[FIELDS.start.name] && !given[FIELDS.start.name] ? { [FIELDS.start.name]: today() } : {}

/** Move an issue or PR to `status` (the `status` command, and the issue a PR closes). */
function moveTo(gh, s, status) {
  const st = statusFor(gh, s, status)
  const inputs = planIssueFields(gh, s, startFields(s, st.option.name))
  setStatus(gh, s, st)
  applyIssueFields(gh, s, inputs)
}

/** Assign `user` ({ id, login }) unless already assigned; an issue with any assignee keeps it. */
function ensureAssignee(gh, s, user) {
  if (s.kind === 'Issue' ? s.assignees.length : s.assignees.includes(user.login)) return
  const userId = user.id
  gh.gql(`mutation($a: ID!, $u: [ID!]!) { addAssigneesToAssignable(input: { assignableId: $a, assigneeIds: $u }) { clientMutationId } }`, { a: s.id, u: [userId] })
}

function setMilestone(gh, s, milestone) {
  if (!milestone || s.milestone?.id === milestone.id) return
  const [m, key] = s.kind === 'Issue' ? ['updateIssue', 'id'] : ['updatePullRequest', 'pullRequestId']
  gh.gql(`mutation($id: ID!, $m: ID!) { ${m}(input: { ${key}: $id, milestoneId: $m }) { clientMutationId } }`, { id: s.id, m: milestone.id })
}

/** Fetch #n and require an issue (a parent or a blocker must be one). */
function fetchIssue(gh, n, role) {
  const x = gh.fetch(n)
  if (x.kind !== 'Issue') throw new Problem(`${role} #${n} is a pull request, not an issue`)
  return x
}

function cmdIssue(gh, n, o) {
  const s = gh.fetch(n)
  if (s.kind !== 'Issue') throw new Problem(`#${n} is a pull request: use \`pr ${n}\``)
  // Resolve and validate everything first, so a bad value changes nothing.
  let type = null
  if (o.type && !gh.types.length) console.log(`note: this repo has no Issue Types, --type ${o.type} skipped`)
  else if (o.type) {
    type = gh.types.find((x) => x.name.toLowerCase() === o.type.toLowerCase())
    if (!type) throw new Problem(`no Issue Type "${o.type}"; this repo has ${gh.types.map((x) => x.name).join(', ')}`)
  }
  const parent = o.parent ? fetchIssue(gh, Number(o.parent), 'parent') : null
  if (parent && s.parent && s.parent !== parent.number) throw new Problem(`#${n} already has parent #${s.parent}, not #${parent.number}`)
  // A child takes its epic's milestone unless one is given.
  const milestone = o.milestone ? gh.milestone(o.milestone) : s.milestone ? null : (parent?.milestone ?? null)
  const blockers = String(o['blocked-by'] ?? '')
    .split(',')
    .map(Number)
    .filter((b) => b && !s.blockedBy.includes(b))
    .map((b) => {
      if (b === n) throw new Problem(`#${n} cannot block itself`)
      return fetchIssue(gh, b, 'blocker')
    })
  // A new issue starts at Todo (a closed one at Done); later moves go through `status`.
  const status = s.item?.values[STATUS] ? null : statusFor(gh, s, s.state === 'OPEN' ? 'Todo' : 'Done')
  const given = Object.fromEntries(Object.entries(FIELDS).map(([k, f]) => [f.name, o[k]]))
  const inputs = planIssueFields(gh, s, { ...startFields(s, status?.option.name, given), ...given })
  const stale = gh.types.length ? TYPE_LABELS.filter((l) => s.labelIds[l]) : [] // the Issue Type replaces them

  if (type && s.type !== type.name) gh.gql(`mutation($id: ID!, $t: ID!) { updateIssue(input: { id: $id, issueTypeId: $t }) { clientMutationId } }`, { id: s.id, t: type.id })
  if (parent && s.parent !== parent.number)
    gh.gql(`mutation($p: ID!, $c: ID!) { addSubIssue(input: { issueId: $p, subIssueId: $c }) { clientMutationId } }`, { p: parent.id, c: s.id })
  setMilestone(gh, s, milestone)
  ensureAssignee(gh, s, gh.viewer)
  for (const b of blockers) gh.gql(`mutation($i: ID!, $b: ID!) { addBlockedBy(input: { issueId: $i, blockingIssueId: $b }) { clientMutationId } }`, { i: s.id, b: b.id })
  if (status) setStatus(gh, s, status)
  applyIssueFields(gh, s, inputs)
  if (stale.length)
    gh.gql(`mutation($l: ID!, $ids: [ID!]!) { removeLabelsFromLabelable(input: { labelableId: $l, labelIds: $ids }) { clientMutationId } }`, {
      l: s.id,
      ids: stale.map((l) => s.labelIds[l]),
    })
  return report(gh, n, { failOn: 'missing' })
}

function cmdPr(gh, n) {
  const s = gh.fetch(n)
  if (s.kind !== 'PullRequest') throw new Problem(`#${n} is an issue: use \`issue ${n}\``)
  const named = s.closes.length ? s.closes : s.refs
  if (!named.length) throw new Problem(`PR #${n} names no issue of this repository: add \`Closes #N\` (or \`Refs #N\`) to its body first`)
  if (named.length > 1) console.log(`note: PR #${n} names ${named.map((c) => `#${c}`).join(', ')}; its milestone comes from #${named[0]}`)
  // Resolve and validate everything first, so a failure changes nothing.
  const named0 = fetchIssue(gh, named[0], 'named issue')
  // Only the issues it closes move to In review; an issue it only refs stays where it is.
  const issues = s.closes.map((c) => (c === named0.number ? named0 : fetchIssue(gh, c, 'closed issue')))
  const want = prLabel(s.title)
  const label = want && !s.labels.includes(want) ? gh.label(want) : null
  if (want && !s.labels.includes(want) && !label) throw new Problem(`no label "${want}": run \`node .claude/scripts/gh-meta.mjs setup\``)
  const review = statusFor(gh, s, 'In review') // a merged or closed PR is refused here
  for (const i of issues) checkStatusMove(i, review.option.name)
  const starts = issues.map((i) => planIssueFields(gh, i, startFields(i, review.option.name)))

  ensureAssignee(gh, s, s.author?.id ? s.author : gh.viewer) // the author; the runner when the author is a bot
  if (label) gh.gql(`mutation($l: ID!, $ids: [ID!]!) { addLabelsToLabelable(input: { labelableId: $l, labelIds: $ids }) { clientMutationId } }`, { l: s.id, ids: [label.id] })
  setMilestone(gh, s, named0.milestone)
  setStatus(gh, s, review)
  issues.forEach((i, k) => {
    setStatus(gh, i, review)
    applyIssueFields(gh, i, starts[k])
  })
  return report(gh, n, { failOn: 'missing' })
}

/**
 * Print what #n carries and misses. failOn: `all` also fails on unchecked PR boxes (check, for
 * /ship), `missing` on missing metadata (issue, pr), `none` only warns (status: the move worked).
 */
function report(gh, n, { failOn }) {
  const s = gh.fetch(n)
  const closes = s.closes
  const named = closes.length ? closes : s.refs
  const issue = named.length ? fetchIssue(gh, named[0], 'named issue') : null
  const { problems, unchecked, warnings } = missing(s, { issue, typed: gh.types.length > 0, issueFields: gh.issueFields.map((f) => f.name) })
  const list = (xs) => xs.map((x) => `#${x}`).join(', ') || '-'
  const what =
    s.kind === 'Issue'
      ? `type ${s.type ?? '-'} · ${Object.entries(s.fields).map(([k, v]) => `${k} ${v}`).join(' · ') || 'no issue fields'} · parent ${s.parent ? `#${s.parent}` : '-'} · blocked by ${s.blockedBy.map((b) => `#${b} ${s.openBlockers.includes(b) ? 'open' : 'closed'}`).join(', ') || '-'}`
      : `labels ${s.labels.join(', ') || '-'} · closes ${list(closes)}${s.refs.length ? ` · refs ${list(s.refs)}` : ''}`
  console.log(`#${n} ${s.kind === 'Issue' ? 'issue' : 'PR'}: ${what}\n  milestone ${s.milestone?.title ?? '-'} · assignees ${s.assignees.join(', ') || '-'} · board ${s.item?.values[STATUS] ?? '-'}`)
  const tag = failOn === 'none' ? 'warning, missing' : 'missing'
  for (const p of problems) console.log(`- ${tag}: ${p}`)
  for (const u of unchecked) console.log(`- unchecked: ${u}`)
  for (const w of warnings) console.log(`- warning: ${w}`)
  const failed = failOn !== 'none' && (problems.length > 0 || (failOn === 'all' && unchecked.length > 0))
  if (!failed && !problems.length) console.log(unchecked.length ? `metadata: ok (${unchecked.length} unchecked boxes block /ship)` : 'metadata: ok')
  return failed ? 1 : 0
}

function cmdSetup(gh) {
  const names = Object.values(FIELDS).map((f) => f.name)
  for (const name of names) {
    const f = gh.issueField(name)
    if (!f) {
      console.log(`issue field ${name}: the organization has none (organization settings → Issue fields; the owner adds it)`)
      continue
    }
    if (gh.boardField(name)) {
      console.log(`issue field ${name}: on the board`)
      continue
    }
    gh.gql(`mutation($p: ID!, $f: ID!) { createProjectV2IssueField(input: { projectId: $p, issueFieldId: $f }) { clientMutationId } }`, { p: gh.board.id, f: f.id })
    console.log(`issue field ${name}: added to the board`)
  }
  for (const [name, l] of Object.entries(PR_LABELS)) {
    if (gh.label(name)) continue
    gh.gql(`mutation($r: ID!, $n: String!, $c: String!, $d: String!) { createLabel(input: { repositoryId: $r, name: $n, color: $c, description: $d }) { clientMutationId } }`, {
      r: gh.repositoryId,
      n: name,
      c: l.color,
      d: l.description,
    })
    console.log(`label ${name}: created`)
  }
  console.log(gh.types.length ? `issue types: ${gh.types.map((t) => t.name).join(', ')}` : 'issue types: none (a personal repo, or not enabled for the organization): issues go without a type')
  // The fields as they are now: the loop above may have just added the issue fields.
  const board = gh.gql(
    `query($p: ID!) { node(id: $p) { ... on ProjectV2 { fields(first: 50) { nodes { ... on ProjectV2FieldCommon { id name } } }
      views(first: 30) { nodes { id name layout filter fields(first: 50) { nodes { ... on ProjectV2FieldCommon { id } } } } } } } }`,
    { p: gh.board.id },
  ).node
  const existing = board.views.nodes.map((v) => ({ ...v, fieldIds: v.fields.nodes.map((f) => f.id) }))
  for (const view of VIEWS) {
    const plan = viewPlan(view, board.fields.nodes, existing)
    if (view.fields.length && !plan.fieldIds.length) {
      console.log(`view ${view.name}: skipped, the board has none of its columns (${view.fields.join(', ')})`)
      continue
    }
    const configuration = view.fields.length ? { visibleFieldIds: plan.fieldIds } : undefined
    let id = plan.id
    // Two steps: CreateProjectV2ViewInput takes no filter (measured), so a new view gets it in the update.
    if (plan.action === 'create')
      id = gh.gql(`mutation($i: CreateProjectV2ViewInput!) { createProjectV2View(input: $i) { projectV2View { id } } }`, {
        i: { projectId: gh.board.id, name: view.name, layout: view.layout, ...(configuration && { configuration }) },
      }).createProjectV2View.projectV2View.id
    if (plan.action !== 'ok')
      gh.gql(`mutation($i: UpdateProjectV2ViewInput!) { updateProjectV2View(input: $i) { clientMutationId } }`, {
        i: { viewId: id, layout: view.layout, filter: view.filter, ...(configuration && { configuration }) },
      })
    const missingNote = plan.missingFields.length ? ` (the board has no ${plan.missingFields.join(', ')})` : ''
    console.log(`view ${view.name}: ${plan.action === 'ok' ? 'up to date' : plan.action === 'create' ? 'created' : 'updated'}${missingNote}. In the UI: ${view.clicks.join('; ')}`)
  }
  return 0
}

const OPTIONS = ['type', ...Object.keys(FIELDS), 'milestone', 'parent', 'blocked-by']

/** argv → { cmd, n, status, opts }; a Problem with the usage when it doesn't parse. */
export function parse(argv) {
  const { values, positionals } = parseArgs({ args: argv, options: Object.fromEntries(OPTIONS.map((k) => [k, { type: 'string' }])), allowPositionals: true, strict: true })
  const [cmd, n, status] = positionals
  const number = /^\d+$/.test(n ?? '') ? Number(n) : null
  const usage = `usage: gh-meta.mjs setup | issue <n> [${OPTIONS.map((o) => `--${o}`).join(' ')}] | status <n> "<Status>" | pr <N> | check <n>`
  const ok = { setup: positionals.length === 1, issue: number && positionals.length === 2, status: number && status && positionals.length === 3, pr: number && positionals.length === 2, check: number && positionals.length === 2 }
  if (!ok[cmd]) throw new Problem(usage)
  if (cmd !== 'issue' && Object.keys(values).length) throw new Problem(`${cmd} takes no options\n${usage}`)
  for (const k of ['start', 'target']) if (values[k] && !/^\d{4}-\d{2}-\d{2}$/.test(values[k])) throw new Problem(`--${k} is a date, YYYY-MM-DD`)
  if (values.parent && !/^\d+$/.test(values.parent)) throw new Problem('--parent is an issue number')
  if (values['blocked-by'] && !/^\d+(,\d+)*$/.test(values['blocked-by'])) throw new Problem('--blocked-by is a list of issue numbers: 12,13')
  return { cmd, n: number, status, opts: { ...values } }
}

function main(argv) {
  let args
  try {
    args = parse(argv)
  } catch (e) {
    console.error(e.message)
    return 2
  }
  try {
    const gh = github()
    if (args.cmd === 'setup') return cmdSetup(gh)
    if (args.cmd === 'issue') return cmdIssue(gh, args.n, args.opts)
    if (args.cmd === 'pr') return cmdPr(gh, args.n)
    if (args.cmd === 'check') return report(gh, args.n, { failOn: 'all' })
    if (args.cmd === 'status') {
      moveTo(gh, gh.fetch(args.n), args.status)
      return report(gh, args.n, { failOn: 'none' })
    }
    throw new Error(`unhandled command ${args.cmd}`)
  } catch (e) {
    if (e instanceof Problem) {
      console.error(e.message)
      return 1
    }
    console.error(`gh-meta: could not run: ${String(e.stderr || e.message).trim().split('\n')[0]}`)
    return 2
  }
}

if (isMain(import.meta.url)) process.exitCode = main(process.argv.slice(2))
