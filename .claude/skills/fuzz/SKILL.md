---
name: fuzz
description: "Property-based UI exploration with Bombadil: it clicks and types on its own and checks invariants (no exceptions, console errors, 4xx/5xx, project properties); shrinks and reproduces violations. Use after a UI change, before a release, or to \"fuzz\" or \"stress\" the UI."
argument-hint: "[url] [time limit, default 3m] | setup | add <property in words>"
---

# /fuzz: let Bombadil explore the UI

Input: $ARGUMENTS

[Bombadil](https://github.com/antithesishq/bombadil) is property-based testing for UIs. You don't script steps. You state what must **always** (or **eventually**) be true, and it explores the app at random looking for a state that breaks it. This complements `ui-verifier`: that agent checks the screens you name, and Bombadil finds the paths nobody thought of.

## `setup` (once per project)

1. **Install** it as a dev dependency: `npm install --save-dev @antithesishq/bombadil`. It brings the CLI and the TypeScript types.
2. **Create `tests/bombadil/spec.ts`** with the defaults and nothing else:

   ```typescript
   export * from "@antithesishq/bombadil/browser/defaults";
   ```

   The defaults check for uncaught exceptions, unhandled rejections, console errors and HTTP 4xx/5xx responses. Their actions are clicks, inputs, scrolling and navigation.
3. **Add the script** `"fuzz": "bombadil browser test --headless --exit-on-violation"` to `package.json`. Then add the `fuzz` row to `docs/agents/project.md` → Checks.
4. **Ignore the traces:** add `.bombadil/` to `.gitignore`.

## Run (no argument, or a URL)

1. **Free RAM:** check that at least ~1500 MB is free (the guard refuses heavy commands below that).
2. **Dev server:** start the app on your worktree's port, or use the URL given. Run Bombadil only against local or staging, never against production, and only with test accounts.
3. **Run it:**

   ```
   mkdir -p .bombadil
   npx bombadil browser test --headless --exit-on-violation --time-limit 3m --output-path .bombadil/run <url> tests/bombadil/spec.ts
   ```

   Exit codes: 0 = no violation in the time limit · 2 = a property was violated · 1 = Bombadil itself failed.
4. **On a violation:**
   - **Shrink** the trace, with the same options as the run: `npx bombadil browser shrink --headless --trace .bombadil/run --output-path .bombadil/run-min <url> tests/bombadil/spec.ts`. Shrinking is experimental, so if it fails, keep the original trace.
   - **Read it:** `npx bombadil trace .bombadil/run-min --screenshots .bombadil/shots` lists the actions and the violation, and writes the screenshots. Look at the last few.
   - **Reproduce** while you fix it: `npx bombadil browser test --reproduce .bombadil/run-min <url> tests/bombadil/spec.ts`.
   - **The owner can watch it** in their browser with `npx bombadil browser inspect .bombadil/run-min`.
   - **Then fix it** with `/fix`. The reproduce command is its repro, and it must pass after the fix.

## `add <property>` (a domain invariant)

- **Extract, then state:** an `extract(state => …)` reads the DOM in every state and returns JSON. A property is a formula over it: `always(...)`, `eventually(...).within(5, "seconds")`, `now(...).implies(...)`.
- **What a property states:** things that must hold on every screen, not one path. For example:
  - "never more than one modal open";
  - "an error banner disappears within 5 s";
  - "a booking time slot is never shown twice";
  - "the logged-in user's name is always in the header".

```typescript
import { extract, always, now, eventually } from "@antithesishq/bombadil";
export * from "@antithesishq/bombadil/browser/defaults";

const errorBanner = extract((s) => s.document.querySelector("[role=alert]")?.textContent ?? null);

export const errorDisappears = always(
  now(() => errorBanner.current !== null).implies(
    eventually(() => errorBanner.current === null).within(5, "seconds"),
  ),
);
```

- **Name and prove it:** give each export a name that reads as the rule, since it appears in reports. Prove the new property can fail (break the app locally, or point it at a known-bad state) before trusting a green run.
- **Exclusions:** if a page must not be explored (logout, delete-account, payment), gate it with a custom action generator or an extractor-based precondition. Don't skip the whole app.
- **Full language reference:** https://antithesishq.github.io/bombadil/

## Report (in Romanian)

- The URL, the time limit, how many states were explored (from the summary), and the violations: the property, a one-line cause, and the shrunk trace path.
- "0 violations in 3m" is evidence for the PR's `## How it was tested`, not proof of absence.
