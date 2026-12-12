---
name: ticket
description: Create a GitHub issue (ticket) in Romanian after a duplicate search, with the project's template, its native Issue Type, milestone, assignee, the organization's issue fields (Priority, Effort), its board Status and relations (parent, blocked by), all set through `gh-meta.mjs`. Use when the user asks for a ticket or issue ("fă un ticket", "deschide un issue") or agrees to one you proposed.
argument-hint: "<problem or title, short>"
---

# /ticket: new GitHub issue, in Romanian

Request: $ARGUMENTS

Policy: [git-workflow.md](../../policy/git-workflow.md) → Tickets, Milestones.

Open issues (for duplicates):
!`gh issue list --state open --limit 30`

Open milestones:
!`gh api repos/{owner}/{repo}/milestones --jq ".[] | [.title, .open_issues, .closed_issues] | @tsv"`

## Bigger than one ticket?

- **A spec from the conversation:** call the Skill tool with `to-spec`. It writes the spec (problem, solution, user stories, implementation and testing decisions, out of scope) as one epic issue.
- **Split a plan or an epic:** call the Skill tool with `to-tickets`. It cuts tracer-bullet vertical slices, each with its blockers, and publishes them as sub-issues.
- **Work too big for one session:** `wayfinder`, through the `library` skill.
- **Triage what's open:** `triage`, through the `library` skill.

All four follow [docs/agents/issue-tracker.md](../../../docs/agents/issue-tracker.md), which applies this project's rules (Romanian, Issue Type, milestone, issue fields) to them.

## 1. Agreement

Create the issue only if the user asked for it or agreed to your proposal. Otherwise propose it (a title, plus one or two lines on why it matters) and stop.

## 2. Duplicates

Search the closed issues too, with two or three keywords in Romanian and in English, plus the file name or the error text:

```
gh issue list --state all --limit 20 --search "<keywords>"
```

- **An issue already covers it:** show it and propose a comment, or a reopen if it was closed without a fix.
- **A near theme is open:** propose extending that issue.
- **The work is too big for one PR:** propose an epic with one child issue per part.

## 3. Facts first

- Before writing, collect the exact error text, the `file:line`, the route, the role or account that sees it, and the command output.
- Reproduce it if that is cheap.
- Never invent anything. What you don't know becomes an open question in the ticket.

## 4. Title and body (Romanian, with diacritics)

- **Title:** `<Zonă>: <problema pe scurt>`, at most 70 characters, no final period. Use the zones from `docs/agents/project.md` → Project.
- **Body:** the structure of the template for its type in [.github/ISSUE_TEMPLATE/](../../../.github/ISSUE_TEMPLATE/) (`feature.md`, `bug.md`, `chore.md`; documentation work and a question for the owner use the structure of `chore.md`), without its front matter and HTML comments. Drop the sections that don't apply.
- **A child issue:** the body's first line is `Parte din #<epic>`, for readers; the native parent comes from `--parent` (step 5).
- **Verbatim parts:** code, commands, file names and errors stay verbatim in backticks, and an error goes in a fenced block. No personal data and no secrets.
- **Footer:** the last line is `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
- **File:** write the body to a file in the scratchpad directory.
- **Diagram:** a flow, a state or a structure gets its `## Diagramă`, chosen by [docs/architecture/diagram-guide.md](../../../docs/architecture/diagram-guide.md); otherwise the section says „Nu se aplică”.

## 5. Create it, then complete it

Pick the metadata from the issue's content, by the rules in [docs/agents/issue-tracker.md](../../../docs/agents/issue-tracker.md) → Metadata:

- **Issue Type:** `Feature` (the `feature.md` template), `Bug` (`bug.md`) or `Task` (`chore.md`: tooling, infrastructure, agents, documentation, a question). No type label.
- **Milestone:** exactly one, by the placement rule of the policy → Milestones (the one the issue serves; cross-cutting work in the earliest still open). A child takes its epic's milestone: leave `--milestone` out and `gh-meta.mjs` copies it from `--parent`.
- **Priority and Effort:** always. `--start` and `--target` (the `Start date` and `Target date` issue fields) only when a date is known.
- **Relations:** `--parent` for a part of an epic, `--blocked-by` for every issue that must merge first.
- **A question for the owner:** also the `question` label (`--label question` on create).

```
gh issue create --title "<Zonă>: <problema>" --body-file <file> --assignee @me
node .claude/scripts/gh-meta.mjs issue <n> --type <Task|Bug|Feature> --milestone "<exact title>" --priority <Urgent|High|Medium|Low> --effort <High|Medium|Low> [--parent <epic>] [--blocked-by <a>,<b>]
```

- `gh-meta.mjs issue` sets the type and the issue fields, puts the issue on the board with Status `Todo`, links the parent and the blockers, and ends with the check. It must print `metadata: ok`; exit 1 names what is still missing.
- **An epic:** create the epic first, then each child with `--parent <epic>`, blockers before the issues they block, so `--blocked-by` can name real numbers.

## 6. Report (in Romanian)

- Give the URL, the type, milestone, Priority and Effort (and why, if a choice was unclear), and one line on what the issue holds.
- If it came up during another task, say how you continue with that task.
- To start working on it: `/new-branch <number>`.
