---
name: library
description: Catalog of ~90 specialist skills and agents that are not in your skill list, to save context. Use when a task needs guidance the listed skills don't cover (backend patterns, CQRS, sagas, Temporal, Docker Agent or Sandboxes, NestJS commits, formal verification, rigorous or autonomous modes, triage, roadmaps, research, writing, retros, teaching), when a skill tells you to use a skill you can't find, or when the owner types /library <name>.
argument-hint: "[skill name] [task]"
---

# /library: the skills that are not loaded

Request: $ARGUMENTS

These skills cost no context until you open one. Their descriptions are not in your skill list.

## How to use one

1. **Find it:** pick the best match from the index below. If `$ARGUMENTS` names a skill, take that one.
2. **Load it:** `Read` its `SKILL.md` at the path its section gives, and follow it as if it had been invoked. Its relative links resolve from its own folder.
3. **When it names other skills:** "Call the Skill tool with X", "the **X** skill" and `/X` are three ways a skill names another one.
   - If X is in your skill list, call the Skill tool with it.
   - Otherwise, find X in this index and read it the same way.
4. **When it names an agent:** spawn `general-purpose`, and make the first line of its brief `Read <agent file> and act as that agent.`
5. **Project rules win:** language, git workflow, tickets and security still apply. A skill's own PR, commit or tracker conventions give way to `pr`, `ship` and `docs/agents/issue-tracker.md`.
6. **Report it:** say in one line which library skill you used.

## Also not in the list until relevant

These live in `.claude/skills/` with `paths:`, so they appear only after you touch a matching file. To use one earlier (planning a stack before files exist), read `.claude/skills/<name>/SKILL.md`.

- **Docker** (Dockerfile, compose, `.dockerignore`): `docker-build-strategies`, `docker-compose-patterns`, `docker-project-foundations`, `docker-destructive-guardrails`, `docker-docs`.
- **NestJS** (`nest-cli.json`, `*.module.ts`, `*.controller.ts`, `*.service.ts`, …): `nestjs-professional-software-engineering`, `nestjs-architecture-principles`, `nestjs-features-performance`, `nestjs-oop-design-patterns`, `nestjs-code-audit`, `nestjs-feature-audit`.
- **API design** (controllers, routes, OpenAPI, GraphQL schemas): `api-design-principles`.
- **TypeScript** (`*.ts`, `*.tsx`): `typescript-best-practices`.

## mattpocock/skills (MIT): `.claude/library/mattpocock/<name>/SKILL.md`

| Name | When |
|---|---|
| `ask-matt` | Ask which skill or flow fits your situation |
| `grill-me` | A relentless interview to sharpen a plan or design |
| `grill-with-docs` | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go |
| `implement-spec` | Implement the result of /to-spec and /to-tickets in code |
| `implement` | Implement a piece of work based on a spec or set of tickets |
| `improve-codebase-architecture` | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever… |
| `pr-body` | Writing a PR body |
| `research` | Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo |
| `retro` | Conduct a retrospective on a coding session |
| `setup-matt-pocock-skills` | Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc… |
| `teach` | Teach the user a new skill or concept, within this workspace |
| `to-questionnaire` | Turn a decision you can't fully answer into a questionnaire for someone else to fill in |
| `triage` | Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and… |
| `wait-what` | The last message did not land: re-pitch it with the missing context |
| `wayfinder` | Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your… |
| `wizard` | Generate an interactive bash wizard that walks a human through steps only they can perform |
| `writing-for-agents` | Writing documents for agents |

## pstack (MIT): `.claude/library/pstack/skills/<name>/SKILL.md`

Cursor names in these skills map through `.claude/library/pstack/docs/harness/claude-code.md` (read it once before the first pstack skill). The tutorial is in `.claude/library/pstack/docs/guide/`.

| Name | When |
|---|---|
| `architect` | Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in |
| `arena` | Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it |
| `automate-me` | "create/update/refresh my -mode skill", "turn/capture my preferences or working style into a skill", or wanting… |
| `benchmark-checklist` | Vet a perf measurement (limiter, tuning, limits, errors, repeatability, relevance, and whether the work happened)… |
| `bro` | Restate the last message in plain human language, with no jargon |
| `correct` | Find the mistakes agents keep repeating in this repo and make each one impossible |
| `create-formal-verification-skill` | Generate a project-local skill that formally verifies the code where a bug costs the most and tests reach the… |
| `create-verification-skill` | Generate a project-local verification skill that drives your app the way a user does — any language, framework… |
| `figure-it-out` | Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or… |
| `how` | Code walkthroughs before changing something, and placement / ownership / layering questions ("where should this… |
| `in-your-own-words` | Restate in your own words what you think the user's goals are and what problem they're trying to solve |
| `interrogate` | "adversarial review", "multi-model review", "challenge this", "stress test this code", "find blind spots", or… |
| `ketchup-video` | Catch the user up like /ketchup, with a short subtitled video of slides for what happened and the waiting calls… |
| `ketchup` | Catch the user up on what changed in this chat since their last message, in plain words and small visuals |
| `maintain-formal-verification-skill` | Bring a project's formal verification back in line with the code after the code changes: find the commits that… |
| `maintain-verification-skill` | Periodic pass that keeps a project's verification skill and feature map honest: parallel source readers per… |
| `make-bot-ui` | Building a custom UI (page, dashboard, buttons) that should wake a Grok Bot over a webhook, when the user must… |
| `no-comments` | Spawn Comment Sicko, fix accepted findings, and offer encodings for claimed constraints |
| `poteto-help` | Guides users through pstack setup, /poteto-mode, and picking the skill, playbook, or principle for a task |
| `poteto-mode` | Poteto's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and… |
| `recall` | Reconstruct your recent working context from your own chat history, live state, and the shared record (user… |
| `reflect-skills` | Mine the active transcript for durable learnings and route each to a concrete edit on an existing skill |
| `reframe` | Teach the expert words for what the operator is building, borrow words from neighboring fields that solved the… |
| `setup-pstack` | Configure which models pstack uses per role and at what reasoning budget |
| `sharpen` | Make a task deeper, not bigger, then rewrite the prompt |
| `show-me-your-work` | Keep a reviewable decision trail for long-running or unattended work: a TSV log with one row per decision (what… |
| `statechart` | Check a TLA+ model of a system that moves between states, such as a product flow, a protocol, or a service, and… |
| `swarm` | Fan out N parallel workers, drain them, and return one report |
| `tdd-bugfix` | Use only when the user explicitly asks for TDD, a failing test, or a regression test, OR when the bug has an… |
| `teach-work` | Explain a body of work plainly so a person actually understands it |
| `technical-writing` | Layered technical-writing standard: Diátaxis structure, Google developer style sentences, STE instruction rules… |
| `typescript-best-practices` | TypeScript best practices |
| `unslop` | Cut AI tells from any writing |
| `why` | 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-backed… |

**Principles:** 25 one-paragraph rules, summarised in `.claude/rules/engineering.md`. Read one in full when a skill names it: `.claude/library/pstack/skills/principle-<name>/SKILL.md`, where `<name>` is one of `attack-the-premise`, `boundary-discipline`, `build-the-lever`, `encode-lessons-in-structure`, `exhaust-the-design-space`, `experience-first`, `explain-the-number`, `fix-root-causes`, `foundational-thinking`, `guard-the-context-window`, `laziness-protocol`, `make-operations-idempotent`, `migrate-callers-then-delete-legacy-apis`, `minimize-reader-load`, `model-the-domain`, `never-block-on-the-human`, `outcome-oriented-execution`, `prove-it-works`, `redesign-from-first-principles`, `separate-before-serializing-shared-state`, `sequence-verifiable-units`, `subtract-before-you-add`, `test-behavior-not-implementation`, `type-system-discipline`.

## Docker (Apache-2.0): `.claude/library/docker/<name>/SKILL.md`

| Name | When |
|---|---|
| `docker-agent-config` | Creating or editing an agent.yaml (or .yml/.hcl) configuration file for Docker Agent (cagent), including defining… |
| `docker-agent-deploy` | Exposing a Docker Agent as a server (MCP, HTTP API, A2A, ACP, or OpenAI-compatible chat), distributing an agent… |
| `docker-agent-run` | Running a Docker Agent with `docker agent run`, choosing a safety/approval mode, using the `--sandbox` isolation… |
| `docker-sandboxes-kits` | Authoring, verifying, publishing, or composing a Docker Sandboxes kit, even if the user just says they want to… |
| `docker-sandboxes-lifecycle` | Creating, running, reattaching to, listing, stopping, or removing Docker Sandboxes (the standalone `sbx` CLI that… |
| `docker-sandboxes-network-credentials` | Configuring what a Docker Sandboxes (`sbx`) sandbox can reach on the network or which credentials it… |

## NestJS (Apache-2.0): `.claude/library/nestjs/<name>/SKILL.md`

| Name | When |
|---|---|
| `nestjs-git-commit-pr-message` | Prepares and publishes intentional Git changes for NestJS projects |

`nestjs-git-commit-pr-message` stays here on purpose: our `pr` and `ship` skills own commits and PRs.

## Backend patterns, wshobson/agents (MIT): `.claude/library/wshobson-backend/skills/<name>/SKILL.md`

| Name | When |
|---|---|
| `architecture-patterns` | Implement proven backend architecture patterns including Clean Architecture, Hexagonal Architecture, and… |
| `cqrs-implementation` | Implement Command Query Responsibility Segregation for scalable architectures |
| `event-store-design` | Design and implement event stores for event-sourced systems |
| `microservices-patterns` | Design microservices architectures with service boundaries, event-driven communication, and resilience patterns |
| `projection-patterns` | Build read models and projections from event streams |
| `saga-orchestration` | Implement saga patterns for distributed transactions and cross-aggregate workflows |
| `temporal-python-testing` | Test Temporal workflows with pytest, time-skipping, and mocking strategies |
| `workflow-orchestration-patterns` | Design durable workflows with Temporal for distributed systems |

### Agents: `.claude/library/wshobson-backend/agents/<name>.md`, `.claude/library/pstack/agents/<name>.md`

Spawn `general-purpose`. The brief's first line is `Read <file> and act as that agent.`, then the task.

| Name | When |
|---|---|
| `backend-architect` | Expert backend architect specializing in scalable API design, microservices architecture, and distributed systems |
| `event-sourcing-architect` | Expert in event sourcing, CQRS, and event-driven architecture patterns |
| `graphql-architect` | Master modern GraphQL with federation, performance optimization, and enterprise security |
| `performance-engineer` | Profile and optimize application performance including response times, memory usage, query efficiency, and… |
| `security-auditor` | Review code and architecture for security vulnerabilities, OWASP Top 10, auth flaws, and compliance issues |
| `tdd-orchestrator` | Master TDD orchestrator specializing in red-green-refactor discipline, multi-agent workflow coordination, and… |
| `temporal-python-pro` | Master Temporal workflow orchestration with Python SDK |
| `test-automator` | Create comprehensive test suites including unit, integration, and E2E tests |
| `comment-sicko` | A deranged comment-hater that savors deletion and condemns workaround code |
| `poteto-agent` | Delegate subagent for code-writing and helper tasks spawned during a `/poteto-mode` run |

### Command: `.claude/library/wshobson-backend/commands/feature-development.md`

| `feature-development` | End-to-end feature orchestration across the agents above (requirements → design → build → test → security → performance). Map its `subagent_type: "backend-development-<x>"` to the agent rule above |
