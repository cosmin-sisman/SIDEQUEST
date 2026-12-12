---
name: feature
description: "Build new or changed behavior: trace the code, data shape first (two sketches, pick one), small verified steps, proof on the running app. Use for any feature or behavior change, after new-branch."
argument-hint: "<issue number | what to build>"
---

# /feature: shape first, then small verified steps

Feature: $ARGUMENTS

Principles: [engineering.md](../../rules/engineering.md). Adapted from pstack's feature playbook and `architect` skill (MIT).

## 1. Goal and trace

- **Restate the goal** in one or two sentences: what changes for which user, and the smallest change that meets it.
- **Not aligned yet?** If the request is vague, or the owner hasn't decided the behavior, call the Skill tool with `grilling` before anything else. It interviews the owner in rounds, with a recommended answer for each question. When the domain terms are fuzzy, also call the Skill tool with `domain-modeling`.
- **Trace what it touches:** Grep and Glob for small areas, `context-scout` for anything wider. Note the helpers to reuse and the files other branches are changing.
- **Read the domain docs:** `GLOSSARY.md` and the ADRs in `docs/adr/` that touch the area ([docs/agents/domain.md](../../../docs/agents/domain.md)).

## 2. Shape

- **Name the data shape first:** the types, the state, where each piece of state lives, the function signatures and the module boundaries. For module and interface design, call the Skill tool with `codebase-design` (deep modules, seams, the deletion test).
- **Sketch two shapes and pick one,** for anything that crosses a module boundary or adds state. Pick the one where:
  - each piece of state has one owner;
  - each task has one way to do it;
  - callers need to know the least.
- **Skip the comparison** for a change inside one function.
- **A fork you can settle by trying it** (whether a state model holds, what a screen should look like): call the Skill tool with `prototype` instead of debating it.
- **Ask the owner only about product or UX forks** (what the user sees or can do), in one round, with a recommendation. Decide technical forks yourself and state them.
- **Draw the shape** when it has a flow, a state or a structure: the diagram that answers its question ([docs/architecture/diagram-guide.md](../../../docs/architecture/diagram-guide.md)). It goes into `docs/architecture/` with the code, and into the PR.
- **Record a decision:** call the Skill tool with `domain-modeling`. It records an ADR in `docs/adr/` when the decision is hard to reverse, surprising and a real trade-off, and new terms in `GLOSSARY.md`.

## 3. Plan in verifiable steps

- **Small units:** break the work into units that each end in a state you can check (it builds, its test passes, the screen renders), and order them so each proves the next is safe. Typically: schema → logic → API → UI.
- **Subtract first:** if something must go, remove it before building on top.
- **Parallel subagents** only for independent pieces with disjoint files. Shared files stay with you.

## 4. Build

- **One step at a time:** build a unit, check it, commit it (small Conventional Commits), then start the next.
- **Tests on observable behavior** where the logic deserves one, red before green, one vertical slice at a time. Call the Skill tool with `tdd`. No tests of mocks.
- **Stay in scope:** anything outside it becomes a ticket proposal.

## 5. Prove

- **On the running app:** drive the feature as a user would. For UI, use `ui-verifier` at 1440 and 390 px, light and dark. For an API, call it with `curl` and check the side effect (the row written, the email queued).
- **Explore once the feature is in place:** for a UI feature, run `/fuzz` to find what the happy path missed.
- **Report it as it is:** "inconclusive" is not a pass.

## 6. Hand off

Call the Skill tool with `pr`. Its description names the shape you chose (and the one you didn't, in a line), the open decisions, and the blast radius.
