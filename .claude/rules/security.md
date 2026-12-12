# Security and data

## Secrets

- **Never print secrets, commit them or ask for them in chat.** That covers service keys, database passwords (and any connection URL that holds one), private keys, API tokens and payment keys. When a command needs one, the owner types it into the host's settings page, into a gitignored env file, or into the prompt of the command that asks for it.
- **Env files:** real env files are gitignored. Only `*.example` files with placeholders are committed.
- **Public env vars are public:** anything prefixed `VITE_`, `NEXT_PUBLIC_` or `PUBLIC_` is compiled into the client bundle. Only public URLs and publishable keys go there.
- **The commit secret scan:** the hooks in `.githooks/` run it on every commit, once a clone has set `git config core.hooksPath .githooks`. The pre-push hook runs `pnpm check`. The `guards.mjs` hook refuses an agent's `--no-verify` and a `PATH=` prefix on commit, merge, pull and push, and changes to `core.hooksPath`. A false positive gets a `secret-scan: allow` comment on its line, never a way around the hook.
- **A leaked secret gets rotated.** A secret that reached a commit or a push is rotated, not just removed.

## Who may write what

- **Authorization lives on the server** (an API that checks the caller, or row-level security). Hiding a button protects nothing. A new table that clients read gets its access policy in the same migration.
- **No personal data in shared places:** patients', clients' or users' names, emails and phone numbers never go into issues, PRs, screenshots, logs or docs. Use made-up test data.
- **Seeds and fixtures are invented:** only `@example.test` emails, made-up names, `+40700000xxx`-style phone numbers, never a copied real row. The old app's seed held a real person's email.

## Production goes through the owner

- **Agents don't write to production:** an agent never runs production migrations, never deploys by hand, and never writes to a production database, including through an MCP (`apply_migration`, a writing `execute_sql`). Reading through an MCP (tables, logs, advisors) is fine.
- **Imports and real accounts are the owner's:** agents write the import and integration logic and test it with invented fixtures and stubs. No agent runs an import on real data (not even a dry run on a real export), connects a real account (a social, ads or payment account, an old app) or calls a real provider, even when a plan or a PR suggests it. Those runs are owner steps, listed under "Before release (owner)". Decided by the owner, 2026-12-03; their words are in `docs/agents/project.md` → Principles.
- **Env vars:** the owner sets them on the hosts. A change that needs a new one says so in the PR (under `Before release (owner)`) and in the release PR.

## Destructive commands

- Before any Docker command that deletes, prunes, resets or force-recreates, read `.claude/skills/docker-destructive-guardrails/SKILL.md`, even when no Docker file was touched yet.
- **Stopping one Compose stack can take down another project's containers** (it happened once). Before `docker compose stop|down`, note what runs per project. Name the stack with `-p`. Afterwards, check that the others are still up.

## Dependency-provided agent skills

- **Never approve them.** pnpm ≥ 12.11 can link a dependency's `skills/` folder into `.claude/skills` on approval, and those are instructions every agent session would follow. Keep `skills: { dirs: [] }` in `pnpm-workspace.yaml`, deny per package (`permissions: { <pkg>: { skills: false } }`), and never run `pnpm approve` for skills.

## Paid APIs

- Model calls and other metered APIs cost the owner money. Tests and smoke runs use stubs or the free tier unless the owner asks otherwise.
