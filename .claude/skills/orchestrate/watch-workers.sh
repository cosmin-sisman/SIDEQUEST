#!/usr/bin/env bash
# Watches the worker windows (named w-*) of one tmux session and prints a line when:
#   PROMPT  a worker's pane shows a permission prompt (it is neither idle nor sending messages);
#   STALL   every worker has been idle for STALL_SECONDS and no heavy job runs.
#   LOST    a worker window that was there is gone (closed, crashed, or killed by someone else);
#   GONE    the tmux session doesn't exist (a typo, or the server died); then it exits 1.
# It only reads panes and the process list; it never sends keys.
#
# A heavy job counts only when its working directory is inside this repository (the main checkout
# or one of its worktrees) and it isn't a shell: another project's vitest, or a shell whose command
# line merely contains "pnpm check", says nothing about these workers.
#
#   bash .claude/skills/orchestrate/watch-workers.sh <tmux session>
#   STALL_SECONDS=900 INTERVAL=60 are the defaults; shorten them only to test the watcher.
#
# Run it as a Monitor, so each line wakes the orchestrator (SKILL.md → Watch the workers).
# Claude Code's "Teach auto mode" dialog is skipped: it blocks nothing.
session="${1:?usage: watch-workers.sh <tmux session>}"
stall_seconds="${STALL_SECONDS:-900}"
interval="${INTERVAL:-60}"
repo=$(cd "$(dirname "$0")" && git rev-parse --path-format=absolute --git-common-dir 2>/dev/null)
repo="${repo%/.git}"
[ -d "$repo" ] || { echo "usage: run watch-workers.sh from inside its repository" >&2; exit 2; }

# Prints one line when a heavy job of this repository runs.
heavy_job_here() {
  local pid cwd
  for pid in $(pgrep -f 'vitest|jest|tsc -p|test:integration|pnpm check'); do
    case "$(cat "/proc/$pid/comm" 2>/dev/null)" in bash | sh | dash | zsh | "") continue ;; esac
    cwd=$(readlink "/proc/$pid/cwd" 2>/dev/null) || continue
    case "$cwd/" in "$repo"/*) echo "$pid"; return ;; esac
  done
}

prev=""
prev_workers=""
idle_since=$(date +%s)
stall_sent=0
while true; do
  cur=""
  busy=0
  n=0
  # A watcher that can't see its session must say so: silent, it looks like "no prompt".
  if ! windows=$(tmux list-windows -t "=$session" -F '#W' 2>/dev/null); then
    echo "GONE: no tmux session '$session' ($(date +%H:%M))"
    exit 1
  fi
  workers=$(echo "$windows" | grep '^w-')
  for w in $prev_workers; do
    echo "$workers" | grep -qxF -- "$w" || echo "LOST: worker window $w is gone ($(date +%H:%M))"
  done
  prev_workers="$workers"
  # Window names are used whole: stripping characters from them once made every capture fail.
  for w in $workers; do
    n=$((n + 1))
    pane=$(tmux capture-pane -p -t "=$session:$w" 2>/dev/null)
    bottom=$(echo "$pane" | grep -v '^[[:space:]]*$' | tail -12)
    # A prompt sits at the bottom of the pane. Higher up, the same words are only scrollback,
    # and a false PROMPT also holds back STALL for as long as it stays on screen.
    if echo "$bottom" | grep -qE 'Allow this|Do you want to|❯ 1\. Yes' && ! echo "$bottom" | grep -q 'Teach auto mode'; then
      cur="$cur $w"
    fi
    echo "$bottom" | tail -8 |
      grep -qE 'esc to interrupt|Running…|running in background|[0-9]+ shells?|tokens' && busy=1
  done
  [ -n "$(heavy_job_here)" ] && busy=1
  if [ "$cur" != "$prev" ] && [ -n "$cur" ]; then
    echo "PROMPT waiting in:$cur ($(date +%H:%M))"
  fi
  prev="$cur"
  if [ "$busy" = 1 ] || [ -n "$cur" ]; then
    idle_since=$(date +%s)
    stall_sent=0
  fi
  if [ "$n" -gt 0 ] && [ "$stall_sent" = 0 ] && [ $(($(date +%s) - idle_since)) -ge "$stall_seconds" ]; then
    echo "STALL: all $n workers idle for $((stall_seconds / 60)) min ($(date +%H:%M))"
    stall_sent=1
  fi
  sleep "$interval"
done
