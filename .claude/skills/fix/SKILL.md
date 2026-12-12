---
name: fix
description: "Fix a bug: reproduce it on the real surface, find the root cause with evidence, lock it with a failing test, make the smallest fix, prove the repro passes. Use for any bug or regression, after new-branch."
argument-hint: "<issue number | symptom>"
---

# /fix: reproduce, root-cause, lock, fix, prove

Bug: $ARGUMENTS

Principles: [engineering.md](../../rules/engineering.md). Adapted from pstack's bug-fix playbook and `tdd` skill (MIT).

**Every shipped line traces to evidence.** A change that "might help" is a hypothesis, not a fix, and it doesn't ship. When evidence refutes a hypothesis, revert what it motivated.

**For a hard bug** (it doesn't reproduce at once, it's intermittent, or it's a performance regression): call the Skill tool with `diagnosing-bugs` and follow its phases (feedback loop → minimise → 3–5 ranked hypotheses → instrument → fix + regression test → cleanup). Then come back here for step 6. Otherwise, the short path:

## 1. Reproduce it yourself

- **On the real surface:** reproduce the bug where the user hit it. For a page, drive the browser (`ui-verifier`, or a quick Playwright script). For an API, use `curl`. For logic, write a script that calls the real function.
- **Make it fire:** if it won't reproduce as reported, tighten the conditions or add logging until it does.
- **Ask the owner only as a last resort,** with the specific reason you can't reach it, after you have driven it as far as it goes.
- **Write down the repro:** the exact command or steps, and the wrong output beside the expected one.

## 2. Find the root cause

- **List the candidate causes,** then eliminate them one by one. Each step, take the check that rules out the most candidates.
- **Use the record:** `git log -L` or `git log -S` and the PR that introduced the code show when and why it changed.
- **Read state, don't guess:** when the state is unclear, add instrumentation and read it while the code runs.
- **Confirm the mechanism** with runtime evidence before you write the fix.
- **Same fault elsewhere?** Check whether the same fault exists in other places.

## 3. Lock it

- **Failing test first:** if there is a cheap test path for this code, write the smallest test that fails for the right reason, and run it to see it fail. Call the Skill tool with `tdd` for what makes a good test and where it belongs (the seam).
- **Otherwise:** keep the step 1 repro as the check (a script, a curl, a scripted browser step), or a `/fuzz` property when the bug is a UI invariant such as "an error banner must disappear".
- **Never** weaken an existing assertion to make it pass.

## 4. Fix

- **The smallest change the evidence justifies,** at the root cause.
- **Hiding is not fixing:** a guard is a fix only if the state it handles is legitimate.
- **No drive-bys:** no cleanups outside the fix. Propose a ticket for them instead.

## 5. Prove

- **Same surface, same repro:** it now passes, and the test from step 3 passes. "Inconclusive" or "checked a different surface" is not a pass. Say so.
- **Commit order:** commit the test before the fix where practical, so the history shows it failing first.

## 6. Hand off

Call the Skill tool with `pr`. Its `## How it was tested` gets the failing-then-passing output verbatim, and `## Why` names the root cause.
