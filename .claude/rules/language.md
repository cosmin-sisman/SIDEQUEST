# Language

| What | Language |
|---|---|
| Chat with the owner | **Romanian, always**, even when the task, a pasted text or a tool output is in English |
| GitHub issues: title, body, comments you start on them | Romanian, with correct diacritics (ș ț ă î â) |
| Branch names, commit messages | English |
| Pull requests: title, description, comments you start on them | English |
| Replies to an existing comment | the language of the comment you answer |
| Messages between sessions (briefs, worker reports) | English, quoting the owner's words verbatim when they decide something |
| Code, comments, identifiers (variables, files, routes, tables, columns) | English, never mixed |
| Skills, rules, agents, `CLAUDE.md`, `docs/` | English |
| UI copy | per project: `docs/agents/project.md` → UI language |

- Inside Romanian text, code, commands, file names, error messages and identifiers stay verbatim, in backticks.
- **Enforced:** `pnpm check` runs `scripts/check-english.mjs`, which fails on a Romanian diacritic in code, schemas, SQL or config and warns on common Romanian identifier words. UI translations are exempt through its `CONFIG.exempt`; a single line can carry `english-check: allow — <reason>`.
