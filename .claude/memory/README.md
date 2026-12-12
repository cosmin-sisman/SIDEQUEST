# The project's memory notes

Owner preferences, lessons and tool quirks that Claude Code sessions write down while working here, one file per note, with [MEMORY.md](MEMORY.md) as the index. They live in git so that every person and every machine has them: a note kept only in a personal `~/.claude` memory never reaches the others. Decided by the owner, 2026-12-12; their words are in `docs/agents/project.md` → Principles.

- **Read on demand:** the index first, then only the notes a task needs. No session loads this folder by itself.
- **They are the history of what was learned, not the rules.** A lesson that changes daily work belongs in the rule, skill or doc that owns its topic (`/reflect`), and the note then only points there. Where a note and a rule file differ, the rule file wins.
- **A new note goes in through a PR,** like any other change: one file with the frontmatter below, and one line in the index. When no rule file fits a lesson, it goes here.
- **No personal data and no secrets,** as everywhere in git ([security.md](../rules/security.md)). Logins go in backticks, never as a bare `@login`.

## Who wrote it

Several people work here, each with their own Claude Code. Every note names the person it was recorded for by their GitHub login, the one the SessionStart hook shows (`Person: GitHub <login>`), and the date. "I" and "my" in a note are a session, usually the orchestrator, not a person.

- **A preference or a decision** quotes the person's words: `Decided by \`<login>\`, <YYYY-MM-DD>: „<their words>”`.
- **A lesson an agent learned** says who it worked for: `Recorded by: GitHub \`<login>\`, <YYYY-MM-DD>`.
- **A change to someone else's note** keeps their line and adds one of its own (`Changed by: GitHub \`<login>\`, <date>: <what>`); it never rewrites who decided.

## The format

```markdown
---
name: <short-kebab-case-slug, the file's name without .md>
description: <one line, used to decide whether to read the note>
author: <GitHub login>
date: <YYYY-MM-DD>
metadata:
  type: user | feedback | project | reference
---

<the fact. For feedback and project notes: **Why:** and **How to apply:** lines.>

Recorded by: GitHub `<login>`, <YYYY-MM-DD>.
```

And its line in [MEMORY.md](MEMORY.md): `- [Title](file.md) — the hook, by \`<login>\``.
