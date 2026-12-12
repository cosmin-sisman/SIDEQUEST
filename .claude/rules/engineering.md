# Engineering principles

How code gets written here, whatever the task. These are distilled from pstack's principles ([cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack), MIT, © Lauren Tan) and kept to the ones that change daily decisions. The procedures that apply them are `/fix` and `/feature`.

- **Smallest change that solves it.** Remove dead code and redundant guards before adding anything. Don't add abstractions, layers, options or validators for cases nobody has hit. Put a decision in one place and pass its result along.
- **Data shape first.** Before writing logic, name the types and structures it works on. Stateful or branchy logic gets one structure (a state machine, a typed model, a lookup table) instead of scattered conditionals.
- **Guards at the boundaries.** Validate and parse at the edges: requests, forms, env, external APIs. Inside, trust the types and keep business logic in pure functions.
- **Fix root causes.** Reproduce first, then ask "why" until the answer is a wrong decision in the code, and fix it there. A retry, a clamp, a swallowed error or a null check that hides an impossible state is not a fix. Then look for the same fault elsewhere.
- **Attack the premise.** If two fixes built on the same assumption both failed, write the assumption down and test it before you try a third.
- **Prove it works on the real thing.** Run the feature, read the actual value, inspect the actual response. "It compiles", a passing mock or your own summary is not proof. Never hand the owner a check you could run yourself.
- **Test behavior, not implementation.** A test asserts what a user or caller can observe. It fails when that behavior breaks and keeps passing when only the internals change. No test is better than a test of mocks.
- **Label your claims.** In reports, mark each claim as measured, read in the code, or a guess.
- **Don't block on reversible choices.** Pick, say what you picked and why, and keep going. Stop only for what is irreversible or outward-facing (merges, deploys, deleted data, messages to people), as [git-workflow.md](../policy/git-workflow.md) and [security.md](security.md) say.
- **Encode a repeated lesson in structure.** If the same correction comes up twice, make it impossible: a type, a lint, a test or a script beats another line of prose (`/reflect`).
