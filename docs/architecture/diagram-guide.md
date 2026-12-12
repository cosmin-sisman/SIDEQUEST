# Diagram guide

All diagrams are Mermaid, because GitHub renders it in issues, PRs and Markdown files with no extra tools. One diagram answers one question. Put that question as a bold line right above the diagram.

- **Size:** at most ~15 participants, states or nodes. Split anything bigger.
- **Labels:** English in `docs/`. In a Romanian issue they may be Romanian.
- **Names:** the code's own names (module, subject, route, table), so a reader can grep them, and the drift check below can verify them.

## Which diagram, when

| Question | Mermaid type | Typical use |
|---|---|---|
| Who calls whom, in what order, sync or async? | `sequenceDiagram` (the default) | a request through the gateway; login and session revocation; outbox → broker → consumers; a webhook intake; a sync with an external system; a local-stack command |
| What states can X be in, and what moves it? | `stateDiagram-v2` | an entity's lifecycle (a lead, an appointment, a task); an outbox row (pending → published → failed); an invite (sent → accepted or expired); a board Status |
| Which way do we go, given conditions? | `flowchart TD` with `{decision}` diamonds | authorization (authenticated? permitted? own or all?); a guard that allows or refuses; a packaging choice; triage of an incoming item |
| What runs where, and what talks to what? | `flowchart LR` with `subgraph`s (C4-style containers) | the topology: the web app, the gateway, the hosts, the broker, the database, workers, external systems; the local stack and its ports |
| What does a schema hold? | `erDiagram` | one service's schema, its own tables only; outbox and inbox tables |
| What are the types and contracts? | `classDiagram` | a message envelope, domain aggregates and value objects |
| What depends on what (work)? | `flowchart` of issues | an epic's blocked-by graph, the order of a phase |
| When does what happen (plan)? | `gantt` or `timeline` | phase milestones, a release plan. Use sparingly: dates go stale |
| What does the user go through? | `journey` | an operator's path across screens |
| How do branches and releases move? | `gitGraph` | the integration branch and production, release tags, a hotfix |
| What's in this idea space? | `mindmap` | brainstorming a domain before its spec |
| What do we do first? | `quadrantChart` | value vs effort when triaging ideas |

- **Avoid** pie, sankey, xychart and other charts unless data really needs one.
- **Avoid** the experimental `C4Context` and `architecture-beta`: GitHub's rendering of them is unreliable. Use a flowchart with subgraphs instead.

## How to draw each

- **Sequence:** `->>` is sync and `-)` is async, and the reply is `-->>`. Use `Note over` for transactions ("outbox row in the same transaction"), and `alt`, `opt` or `loop` for branches and retries. A message subject carries its version (`leads.lead.moved.v1`).
- **State:** label every transition with its trigger (an event or a command), with guards in `[ ]`. Terminal states go to `[*]`.
- **Decision:** every diamond is a yes/no question, and every leaf is an outcome (an HTTP code, an action).
- **Text:** a `;` inside a sequence message ends the statement and breaks the diagram. Use a comma or "and".

## Where diagrams live

```mermaid
flowchart LR
  idx["docs/architecture/README.md: the index"] --> ov["overview.md: the topology"]
  idx --> flows["flows/: one sequence diagram per flow"]
  idx --> dom["domains/(domain).md: context, events in and out, ER, states"]
  idx --> guide["diagram-guide.md: this guide"]
  idx -.->|links| specs["docs/specs/: intent, per domain"]
  idx -.->|links| adr["docs/adr/: decisions, never rewritten"]
  gh(["issues and PRs"]) -.->|embed a copy or link| idx
```

| Where | What | Lifetime |
|---|---|---|
| `docs/architecture/` | **as built**: what the code does now. The source of truth | updated in the same PR as the code |
| `docs/specs/<domain>.md` | **intent**: what a domain will do, before and while it's built | updated in place while the domain is built |
| `docs/adr/` | **decisions** and the diagrams that explain them | never rewritten: a changed decision gets a new ADR that supersedes the old one |
| issues | **sketches** | when the issue closes, the final diagram is in `docs/` and the issue links it |
| PRs | a copy of every diagram the PR adds or changes, so the reviewer sees it | frozen with the PR |

## Keeping diagrams true

1. **Same PR.** A PR that changes a flow, a message contract, a route, a schema or the topology updates the diagram in `docs/architecture/` and shows it in its body. The PR template has a box for it, and `/ship` refuses an unticked box.
2. **Generate what can be generated:** ER diagrams from the schema files, the subject list from the contracts package, routes from the OpenAPI document. Each generator comes with its source: the first schema, the contracts package, the OpenAPI document. It regenerates its file, and `pnpm check` fails when the file no longer matches the code. Until a generator exists, the drift check below covers those names.
3. **Drift check for hand-drawn names:** `pnpm check` runs `scripts/check-diagrams.mjs`. It reads the Mermaid blocks under `docs/architecture/` and checks the names it can recognize against their sources:
   - message subjects (`<domain>.<name>.v<N>`) against the contracts package;
   - routes (`/api/v<N>/…`) against the OpenAPI document;
   - workspace paths (`apps/…`, `packages/…`) and package names (`@scope/name`) against the workspace;
   - hosts (`host: <name>`) against the compose file.

   A source that doesn't exist yet is off. A name a diagram shows before it is built goes on a `%% planned: <name>, <name>` line inside that block, and is removed when it is built.
4. **The index** (`docs/architecture/README.md`) lists every diagram with the question it answers, the date it was last verified against the code, and the PR that last changed it.
5. **Rendering:** `pnpm docs:diagrams` parses and renders every Mermaid block in the Markdown files (headless Chromium). `/pr` runs it when a PR touches a Mermaid block. It is slow, so it isn't part of `pnpm check`. A dependency-free parser that covers sequence, state, flowchart and ER diagrams doesn't exist yet. `@mermaid-js/parser` covers other types only.
