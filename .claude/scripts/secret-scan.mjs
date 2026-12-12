#!/usr/bin/env node
// The commit secret scan's CLI. The commit-msg hook in .githooks/ runs it once per
// commit and merge (core.hooksPath=.githooks, set once per clone with `git config core.hooksPath .githooks`),
// with --message-file: the staged changes (for a merge, what the merge adds itself) and the
// message in one node start. pre-commit and pre-merge-commit do nothing and point there. The
// logic lives in secret-scan-core.mjs; this file only runs it, always, so a path comparison
// can never switch the scan off.
//
//   node .claude/scripts/secret-scan.mjs [--staged]                    the staged changes (default)
//   node .claude/scripts/secret-scan.mjs --message-file <path>         the staged changes and a commit message file
//   node .claude/scripts/secret-scan.mjs --message-file <path> --message-only   the message file alone
//   --max-mb <n>, or SECRET_SCAN_MAX_MB=<n>                            read up to n MB (default 2)
//
//   exit 0: clean. 1: a likely secret, or more than the cap (never half scanned).
//   2: could not scan (git failed, an unreadable file, a bad option, a bug in the scanner).
//   The hooks refuse the commit on 1 and on 2.
import { run } from './secret-scan-core.mjs'

let result
try {
  result = run(process.argv.slice(2))
} catch (e) {
  // A bug in the scanner is "could not scan" (exit 2), never a crash the hook can't tell apart.
  result = { code: 2, stderr: `secret-scan: could not scan: ${String(e?.message || e).split('\n')[0]}` }
}
if (result.stdout) console.log(result.stdout)
if (result.stderr) console.error(result.stderr)
process.exitCode = result.code
