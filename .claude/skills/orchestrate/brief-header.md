# The brief header (the top of every brief)

Every brief starts with the block below, filled in. It tells a worker who is speaking, how to answer, which standing owner rules apply, and how to sign a decision. Keep your filled copy in `.claude/orchestrator/parts/` and paste it; update it the moment your session name changes.

```text
From the orchestrator (`<session name>`<; it was `<older name>` before its process restarted, and it is the same session <session id>>), on the owner's behalf. Protocol: .claude/skills/orchestrate/worker.md. Reply with SendMessage to the `from` address of my last message to you. My session name changes when my process restarts, and `node .claude/scripts/orchestrator.mjs status` shows who is registered. Send ACK first, then QUESTION / UPDATE / BLOCKED / DONE.

## Owner rule (verbatim, `<login>`, <YYYY-MM-DD>)
<each standing owner rule this task can touch, in the owner's own words, then one line in English saying what it means for the worker>

<only while the owner is away:> The owner is away („<their words>”, <date>): decide technical, reversible choices yourself and say what you chose and why; send me only real QUESTIONs. A decision you record names who made it: "Decided by the orchestrator `<session name>`, delegated by `<login>`, <YYYY-MM-DD>" (never "Decided by `<login>`"). Copy older decisions' attribution from their source, never normalize it.
```

- **The standing owner rules** are in [.claude/rules/security.md](../../rules/security.md) → Production goes through the owner, and the owner's own words are in `docs/agents/project.md` → Principles. Quote the words; for what they mean, use security.md's wording instead of a paraphrase of your own.
- **Session names:** a resumed or restarted session gets a new name and a new address, while its session id stays. Workers can't reach the old name.
  - Re-register with `node .claude/scripts/orchestrator.mjs claim "$CLAUDE_CODE_SESSION_ID" <new name>` (the environment variable, in a Bash command; [SKILL.md](SKILL.md) → Claim and orient has both spellings), so the SessionStart hook points new workers at a name that answers.
  - Tell every live worker the new name, and say in the header that the reply goes to the `from` address of your last message.
  - In decisions, keep the name the briefs and PRs already carry for that day, so one orchestrator doesn't read as two.
- **The owner's delegation is theirs to give.** Write the "owner is away" paragraph only when the owner said so in this session or the ledger records it, with their words and the date.
