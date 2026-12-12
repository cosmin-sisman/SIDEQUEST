// Tests for gh-meta.mjs: which metadata an issue or PR must carry, and the values it accepts.
// The fixtures are shaped like GitHub's GraphQL answers. Run: node --test .claude/scripts/
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { ANSWERS_APPLIED, boardItemId, checkStatusMove, missing, normalize, viewPlan, VIEWS, parse, prLabel, resolveOption, uncheckedBoxes } from './gh-meta.mjs'

const BOARD = 'PVT_board'
const board = (status) => ({
  nodes: [
    { id: 'other', project: { id: 'PVT_other' }, fieldValues: { nodes: [{ name: 'Done', field: { name: 'Status' } }] } },
    ...(status ? [{ id: 'PVTI_1', project: { id: BOARD }, fieldValues: { nodes: [{ name: status, field: { name: 'Status' } }] } }] : []),
  ],
})
const issueFields = (pairs) => ({ nodes: Object.entries(pairs).map(([name, v]) => (/^\d{4}-/.test(v) ? { value: v, field: { name } } : { name: v, field: { name } })) })
const issueNode = (over = {}) => ({
  __typename: 'Issue',
  id: 'I_1',
  number: 12,
  title: 'Infra: local stack',
  body: '## Problem\n- [ ] a task',
  state: 'OPEN',
  issueType: { name: 'Task' },
  issueFieldValues: issueFields({ Priority: 'High', Effort: 'Medium', 'Start date': '2026-11-25' }),
  milestone: { id: 'M_0', title: 'Phase 0' },
  assignees: { nodes: [{ login: 'dev' }] },
  labels: { nodes: [{ id: 'L_1', name: 'ready-for-agent' }] },
  parent: { number: 7 },
  blockedBy: { nodes: [{ number: 10, state: 'CLOSED' }, { number: 11, state: 'OPEN' }] },
  projectItems: board('Todo'),
  ...over,
})
const prNode = (over = {}) => ({
  __typename: 'PullRequest',
  id: 'PR_1',
  number: 29,
  title: 'chore(infra): add the one-command local stack [#12]',
  body: '## Why\nCloses #12\n\n## Checklist\n- [x] One change\n<!-- - [ ] a commented-out box -->',
  author: { id: 'U_dev', login: 'dev' },
  milestone: { id: 'M_0', title: 'Phase 0' },
  assignees: { nodes: [{ login: 'dev' }] },
  labels: { nodes: [{ id: 'L_2', name: 'chore' }] },
  state: 'OPEN',
  closingIssuesReferences: { nodes: [{ number: 12, repository: { nameWithOwner: REPO } }] },
  projectItems: board('In review'),
  ...over,
})
const REPO = 'org/repo'
const issue = (over) => normalize(issueNode(over), BOARD, REPO)
const pr = (over) => normalize(prNode(over), BOARD, REPO)

test('normalize reads the issue fields, the open blockers and only the item of the repo board', () => {
  const s = issue()
  assert.deepEqual(s.fields, { Priority: 'High', Effort: 'Medium', 'Start date': '2026-11-25' })
  assert.deepEqual(s.item, { id: 'PVTI_1', values: { Status: 'Todo' } })
  assert.deepEqual([s.blockedBy, s.openBlockers], [[10, 11], [11]])
  assert.deepEqual([s.kind, s.type, s.parent, s.milestone.title, s.labelIds], ['Issue', 'Task', 7, 'Phase 0', { 'ready-for-agent': 'L_1' }])
  assert.equal(issue({ projectItems: board(null) }).item, null)
})

test("a PR closes what its body closes; GitHub's linked issues are kept apart, this repo only", () => {
  assert.deepEqual([pr().closes, pr().author], [[12], { id: 'U_dev', login: 'dev' }])
  assert.deepEqual(pr({ closingIssuesReferences: { nodes: [] }, body: 'Fixes #5, #3\nRefs #20' }).closes, [5]) // GitHub closes one issue per keyword
  assert.deepEqual(pr({ closingIssuesReferences: { nodes: [] }, body: 'Fixes #5, #3\nRefs #20' }).refs, [3, 20])
  const linked = (pairs) => ({ nodes: pairs.map(([number, nameWithOwner]) => ({ number, repository: { nameWithOwner } })) })
  assert.deepEqual(pr({ closingIssuesReferences: linked([[14, REPO], [2, 'other/repo'], [9, REPO]]) }).linked, [9, 14]) // this repo only, ascending
  assert.deepEqual(issue({ body: 'Closes #4' }).closes, [])
})

test('a complete issue is missing nothing', () => {
  assert.deepEqual(missing(issue()), { problems: [], unchecked: [], warnings: [] })
})

test('an issue without type, milestone, assignee, board or issue fields lists each', () => {
  const s = issue({ issueType: null, milestone: null, assignees: { nodes: [] }, issueFieldValues: issueFields({ Effort: 'Low' }), projectItems: board(null) })
  assert.deepEqual(missing(s).problems, ['no assignee', 'not on the Project board', 'no Issue Type (Task, Bug or Feature)', 'no milestone', 'no Priority'])
})

test('dates are optional; fields the organization lacks are not required', () => {
  assert.deepEqual(missing(issue({ issueFieldValues: issueFields({ Priority: 'Low', Effort: 'Low' }) })).problems, [])
  assert.deepEqual(missing(issue({ issueFieldValues: issueFields({}) }), { issueFields: [] }).problems, [])
})

test('without Issue Types (a personal repo) the type and the type labels are not required', () => {
  const s = issue({ issueType: null, labels: { nodes: [{ id: 'L', name: 'bug' }] } })
  assert.deepEqual(missing(s, { typed: false }).problems, [])
  assert.match(missing(s).problems.join(), /type label bug: the Issue Type replaces it/)
})

test('a complete PR is missing nothing; its unchecked boxes are reported apart', () => {
  assert.deepEqual(missing(pr(), { issue: issue() }), { problems: [], unchecked: [], warnings: [] })
  const open = pr({ body: 'Closes #12\n## Before merge\n- [ ] the owner sets `API_KEY`' })
  assert.deepEqual(missing(open, { issue: issue() }), { problems: [], unchecked: ['the owner sets `API_KEY`'], warnings: [] })
})

test('a PR must carry the label of its title, an issue and that issue milestone', () => {
  const s = pr({ title: 'feat(auth): sign in [#12]', body: 'no issue named', milestone: null, assignees: { nodes: [] }, closingIssuesReferences: { nodes: [] }, projectItems: board(null) })
  assert.deepEqual(missing(s, { issue: issue() }).problems, [
    'no assignee',
    'not on the Project board',
    'the author dev is not an assignee',
    'no type label "enhancement" (from the title)',
    'names no issue: the body needs `Closes #N`, or `Refs #N` when the issue stays open',
    'no milestone (the issue\'s: "Phase 0")',
  ])
})

test('an open PR is In review, assigned to its author, with a conventional title and a milestone', () => {
  const s = pr({ title: 'Add things [#12]', assignees: { nodes: [{ login: 'someone' }] }, projectItems: board('Todo') })
  assert.deepEqual(missing(s, { issue: issue() }).problems, ['the author dev is not an assignee', 'board Status Todo, an open PR is In review', 'the title is not a Conventional Commit, so it has no type label'])
  assert.deepEqual(missing(pr({ milestone: null }), { issue: issue({ milestone: null }) }).problems, ["no milestone (the issue's, and the issue has none)"])
  assert.deepEqual(missing(pr({ state: 'MERGED', projectItems: board('Done') }), { issue: issue() }).problems, []) // In review applies to open PRs only
  assert.deepEqual(missing(pr({ author: { login: 'dependabot' }, assignees: { nodes: [{ login: 'dev' }] } }), { issue: issue() }).problems, []) // a bot author
})

test('the PR type label follows the Conventional Commit type', () => {
  assert.equal(prLabel('feat(auth): x [#1]'), 'enhancement')
  assert.equal(prLabel('feat!: x'), 'enhancement')
  assert.equal(prLabel('fix: x'), 'bug')
  assert.equal(prLabel('docs(adr): x'), 'documentation')
  for (const t of ['chore', 'refactor', 'perf', 'test', 'build', 'ci', 'revert']) assert.equal(prLabel(`${t}: x`), 'chore')
  assert.equal(prLabel('release-3: x'), null)
  assert.equal(prLabel('Add things'), null)
})

test('a single-select value is an option name, any case, else the options are listed', () => {
  const f = { name: 'Priority', options: ['Urgent', 'High', 'Medium', 'Low'].map((name, i) => ({ id: `o${i}`, name })) }
  assert.equal(resolveOption(f, 'high').id, 'o1')
  assert.equal(resolveOption(f, ' Low ').id, 'o3')
  assert.throws(() => resolveOption(f, 'P1'), /Priority: "P1" is not an option; use one of "Urgent", "High", "Medium", "Low"/)
  const status = { name: 'Status', options: [{ id: 's', name: 'In progress' }, { id: 't', name: 'In review' }] }
  assert.equal(resolveOption(status, 'in progress').name, 'In progress')
  assert.throws(() => resolveOption(status, 'In'), /not an option/)
})

test('unchecked boxes skip ticked ones, HTML comments and fenced code', () => {
  assert.deepEqual(uncheckedBoxes('- [x] done\n- [ ] open one\n  * [ ] nested\n+ [ ] plus\n<!--\n- [ ] hidden\n-->\n[ ] not a list item'), ['open one', 'nested', 'plus'])
  assert.deepEqual(uncheckedBoxes('```md\n- [ ] an example\n```\n~~~\n- [ ] another\n~~~\n- [ ] real'), ['real'])
})

test('arguments: commands, options and their formats', () => {
  assert.deepEqual(parse(['issue', '12', '--priority', 'High', '--blocked-by', '10,11']), { cmd: 'issue', n: 12, status: undefined, opts: { priority: 'High', 'blocked-by': '10,11' } })
  assert.equal(parse(['status', '12', 'In progress']).status, 'In progress')
  assert.equal(parse(['setup']).cmd, 'setup')
  assert.throws(() => parse(['issue', 'x']), /usage/)
  assert.throws(() => parse(['status', '12']), /usage/)
  assert.throws(() => parse(['pr', '29', '--effort', 'Low']), /takes no options/)
  assert.throws(() => parse(['issue', '12', '--target', '25.11.2026']), /YYYY-MM-DD/)
  assert.throws(() => parse(['issue', '12', '--blocked-by', '#10']), /list of issue numbers/)
  assert.throws(() => parse(['issue', '12', '--size', 'M']), /Unknown option/)
})

test('a closed issue or a merged PR may only move to Done, never back out of it (that would reopen it)', () => {
  const closed = issue({ state: 'CLOSED' })
  const merged = pr({ state: 'MERGED' })
  assert.doesNotThrow(() => checkStatusMove(closed, 'Done'))
  assert.doesNotThrow(() => checkStatusMove(merged, 'Done'))
  for (const status of ['Todo', 'In progress', 'In review']) {
    assert.throws(() => checkStatusMove(closed, status), /#12 is closed: its Status can only be Done/)
    assert.throws(() => checkStatusMove(merged, status), /#29 is merged: its Status can only be Done/)
  }
  assert.doesNotThrow(() => checkStatusMove(issue({ state: 'OPEN' }), 'In review'))
})

test('a Refs is never a closing reference; a linked branch that would close a referenced issue is flagged', () => {
  const linked = (n) => ({ nodes: [{ number: n, repository: { nameWithOwner: REPO } }] })
  const refsOnly = pr({ body: 'Refs #28', closingIssuesReferences: linked(28) })
  assert.deepEqual([refsOnly.closes, refsOnly.refs, refsOnly.linked], [[], [28], [28]])
  assert.deepEqual(missing(refsOnly, { issue: issue() }).problems, [
    "GitHub will close #28 on merge (the PR comes from a branch linked to it), but the body doesn't close it: write `Closes #28`, or remove the link in the PR's Development panel",
  ])
  const refsUnlinked = pr({ body: 'Refs #28', closingIssuesReferences: { nodes: [] } })
  assert.deepEqual(missing(refsUnlinked, { issue: issue() }).problems, [])
  assert.deepEqual(missing(pr({ body: 'no issue', closingIssuesReferences: { nodes: [] } }), { issue: issue() }).problems, [
    'names no issue: the body needs `Closes #N`, or `Refs #N` when the issue stays open',
  ])
})

describe('the board views', () => {
  const fields = ['Title', 'Status', 'Priority', 'Effort', 'Assignees', 'Linked pull requests', 'Parent issue', 'Sub-issues progress', 'Milestone', 'Start date', 'Target date', 'Labels', 'Reviewers'].map((name, i) => ({ id: `F${i}`, name }))
  const overview = VIEWS.find((v) => v.name === 'Overview')

  test('a missing view is created with the columns the board has, in order', () => {
    const plan = viewPlan(overview, fields, [])
    assert.equal(plan.action, 'create')
    assert.deepEqual(plan.fieldIds, ['F0', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11'])
    assert.deepEqual(plan.missingFields, [])
  })

  test('an existing view is left alone when it matches, updated when it drifted', () => {
    const plan = viewPlan(overview, fields, [])
    const same = { id: 'V1', name: 'Overview', layout: 'TABLE_LAYOUT', filter: 'is:issue', fieldIds: plan.fieldIds }
    assert.equal(viewPlan(overview, fields, [same]).action, 'ok')
    assert.deepEqual(viewPlan(overview, fields, [{ ...same, filter: null }]), { action: 'update', id: 'V1', fieldIds: plan.fieldIds, missingFields: [] })
    const reordered = { ...same, fieldIds: [...plan.fieldIds].reverse() } // GitHub stores the board's order
    assert.equal(viewPlan(overview, fields, [reordered]).action, 'ok')
    assert.equal(viewPlan(overview, fields, [{ ...same, fieldIds: plan.fieldIds.slice(1) }]).action, 'update')
  })

  test('a column the board lacks is reported, not invented', () => {
    assert.deepEqual(viewPlan(overview, fields.filter((f) => f.name !== 'Effort'), []).missingFields, ['Effort'])
  })

  test('a roadmap sends no columns, and an existing one is compared on layout and filter only', () => {
    const roadmap = VIEWS.find((v) => v.name === 'Roadmap')
    assert.deepEqual(viewPlan(roadmap, fields, []).fieldIds, [])
    assert.equal(viewPlan(roadmap, fields, [{ id: 'R', name: 'Roadmap', layout: 'ROADMAP_LAYOUT', filter: 'is:issue', fieldIds: ['F0', 'F1'] }]).action, 'ok')
  })

  test('every view says what only the UI can set', () => {
    for (const v of VIEWS) assert.ok(v.clicks.length > 0, v.name)
    assert.match(overview.clicks.join(), /Show hierarchy: off/)
  })
})

describe('warnings that never fail a check', () => {
  test('a PR that only refs its issue', () => {
    const s = pr({ body: 'Refs #12', closingIssuesReferences: { nodes: [] } })
    assert.deepEqual(missing(s, { issue: issue() }).warnings, ['closes no issue, it only refs #12: fine for work on an issue that stays open'])
    assert.deepEqual(missing(s, { issue: issue() }).problems, [])
  })

  test('an issue closed as done with no PR; questions, not-planned and PR-closed issues are exempt', () => {
    const closed = (over) => issue({ state: 'CLOSED', stateReason: 'COMPLETED', closedByPullRequestsReferences: { nodes: [] }, ...over })
    assert.match(missing(closed()).warnings.join(), /closed with no PR that closed it/)
    assert.deepEqual(missing(closed({ closedByPullRequestsReferences: { nodes: [{ number: 29, merged: true, repository: { nameWithOwner: REPO } }] } })).warnings, [])
    // an unmerged PR, or one from another repository, didn't close it
    assert.match(missing(closed({ closedByPullRequestsReferences: { nodes: [{ number: 30, merged: false, repository: { nameWithOwner: REPO } }] } })).warnings.join(), /closed with no PR/)
    assert.match(missing(closed({ closedByPullRequestsReferences: { nodes: [{ number: 31, merged: true, repository: { nameWithOwner: 'other/repo' } }] } })).warnings.join(), /closed with no PR/)
    assert.deepEqual(missing(closed({ stateReason: 'NOT_PLANNED' })).warnings, [])
  })

  test('a question closed before its answers were applied; the closing PR or the orchestrator\'s comment clears it', () => {
    const question = (label, over) =>
      issue({ state: 'CLOSED', stateReason: 'COMPLETED', closedByPullRequestsReferences: { nodes: [] }, labels: { nodes: [{ id: 'L', name: label }] }, ...over })
    for (const label of ['needs-owner', 'question'])
      assert.match(missing(question(label)).warnings.join(), /a question closed before its answers were applied/)
    // An answer in a comment is not the answers applied.
    assert.match(missing(question('needs-owner', { comments: { nodes: [{ body: 'Decis de `owner`: varianta A.' }] } })).warnings.join(), /before its answers were applied/)
    // The PR that applies them closed it.
    assert.deepEqual(missing(question('needs-owner', { closedByPullRequestsReferences: { nodes: [{ number: 40, merged: true, repository: { nameWithOwner: REPO } }] } })).warnings, [])
    // Nothing to build: the orchestrator closed it saying where the answers went.
    const noted = { comments: { nodes: [{ body: `${ANSWERS_APPLIED} docs/specs/leads.md §6, #300.` }] } }
    assert.deepEqual(missing(question('needs-owner', noted)).warnings, [])
    // An answered question (labelled ready-for-agent by then) closed that way needs no PR either.
    assert.deepEqual(missing(question('ready-for-agent', noted)).warnings, [])
    // Not planned: no warning.
    assert.deepEqual(missing(question('needs-owner', { stateReason: 'NOT_PLANNED' })).warnings, [])
    // Still open: nothing to say.
    assert.deepEqual(missing(question('needs-owner', { state: 'OPEN', stateReason: null })).warnings, [])
  })
})

describe('adding an item to the board', () => {
  const ADD = 'addProjectV2ItemById'
  const fakeGh = (addAnswer, fetched) => ({
    board: { id: BOARD },
    gql: (query) => {
      assert.ok(query.includes(ADD))
      if (addAnswer instanceof Error) throw addAnswer
      return { [ADD]: { item: { id: addAnswer } } }
    },
    fetch: () => fetched,
  })
  const offBoard = issue({ projectItems: board(null) })

  test('an issue already on the board keeps its item, without an add', () => {
    assert.equal(boardItemId(fakeGh(new Error('must not add'), null), issue()), 'PVTI_1')
  })

  test('an issue off the board is added', () => {
    assert.equal(boardItemId(fakeGh('PVTI_new', null), offBoard), 'PVTI_new')
  })

  test('an issue a board workflow added meanwhile is a success: its item is read back', () => {
    const raced = fakeGh(new Error('Content already exists in this project'), issue())
    assert.equal(boardItemId(raced, offBoard), 'PVTI_1')
  })

  test('any other error still fails', () => {
    assert.throws(() => boardItemId(fakeGh(new Error('Resource not accessible by integration'), issue()), offBoard), /not accessible/)
  })
})
