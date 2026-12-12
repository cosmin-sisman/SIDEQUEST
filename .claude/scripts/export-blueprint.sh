#!/usr/bin/env bash
# Exports this repo's agent system as a generic blueprint (.claude/bootstrap/README.md): the
# files of export-blueprint.mjs's MANIFEST, without local state or project docs, with a blank
# docs/agents/project.md, a README and a CHANGELOG. It refuses to export when a project name
# (docs/agents/project.md → title, "Project names", the git remote) appears in any file.
#
#   bash .claude/scripts/export-blueprint.sh --dir <path>         → a new or empty folder
#   bash .claude/scripts/export-blueprint.sh [path without ext]   → <path>.zip (default
#                                                                   ~/agent-blueprint-YYYYMMDD)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
if [ "${1:-}" = "--dir" ]; then
  [ -n "${2:-}" ] || { echo "usage: export-blueprint.sh --dir <path> | [archive path]" >&2; exit 2; }
  exec node "$here/export-blueprint.mjs" --dir "$2"
fi
out="${1:-$HOME/agent-blueprint-$(date +%Y%m%d)}"
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT
node "$here/export-blueprint.mjs" --dir "$stage/agent-blueprint"
cd "$stage"
rm -f "$out.zip"
if command -v zip >/dev/null 2>&1; then
  zip -qr "$out.zip" agent-blueprint
elif command -v python3 >/dev/null 2>&1; then
  python3 -m zipfile -c "$out.zip" agent-blueprint
else
  tar czf "$out.tar.gz" agent-blueprint; echo "blueprint: $out.tar.gz (no zip or python3)"; exit 0
fi
echo "blueprint: $out.zip ($(du -h "$out.zip" | cut -f1))"
