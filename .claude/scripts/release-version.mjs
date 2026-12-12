#!/usr/bin/env node
// The next release tag, from the latest `vMAJOR.MINOR.PATCH` tag on GitHub
// (.claude/policy/git-workflow.md → Releases):
//
//   node .claude/scripts/release-version.mjs           a release from development: MINOR + 1, PATCH 0
//   node .claude/scripts/release-version.mjs --hotfix  a hotfix on main: PATCH + 1
//   node .claude/scripts/release-version.mjs --major   the owner's go-live call: v1.0.0 (MAJOR + 1 later)
//
// No tag yet: a release is v0.1.0, and a hotfix has nothing to fix. Tags are read from `origin`
// (`git ls-remote`), so a checkout that never fetched them still counts them. Tags that aren't
// strict vX.Y.Z (an old `release-4`, `v1.2`) are ignored.
//
//   exit 0: prints the version. 2: could not compute it (bad arguments, git failed, a hotfix
//   with no release yet): the message says why.
import { execFileSync } from 'node:child_process'
import { isMain } from './shared.mjs'

const SEMVER_TAG = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/

/** `v1.2.3` → { major: 1, minor: 2, patch: 3 }; anything else → null. */
export function parseVersion(tag) {
  const m = SEMVER_TAG.exec(String(tag).trim())
  return m ? { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]) } : null
}

const compare = (a, b) => a.major - b.major || a.minor - b.minor || a.patch - b.patch
const format = (v) => `v${v.major}.${v.minor}.${v.patch}`

/** The highest strict semver tag in the list, or null. */
export function latestVersion(tags) {
  const versions = tags.map(parseVersion).filter(Boolean).sort(compare)
  return versions.at(-1) ?? null
}

/**
 * The tag the next release gets.
 * @param {string[]} tags  the repository's tags
 * @param {'release' | 'hotfix' | 'major'} kind
 * @returns {string}
 */
export function nextVersion(tags, kind = 'release') {
  const latest = latestVersion(tags)
  if (!latest) {
    if (kind === 'hotfix') throw new Error('no vX.Y.Z tag yet: nothing in production to hotfix')
    return kind === 'major' ? 'v1.0.0' : 'v0.1.0'
  }
  if (kind === 'hotfix') return format({ ...latest, patch: latest.patch + 1 })
  if (kind === 'major') return format({ major: latest.major + 1, minor: 0, patch: 0 })
  return format({ ...latest, minor: latest.minor + 1, patch: 0 })
}

/** The tag names on `origin`, without the `^{}` peeled duplicates. */
function remoteTags() {
  const out = execFileSync('git', ['ls-remote', '--tags', '--refs', 'origin'], { encoding: 'utf8' })
  return out
    .split('\n')
    .map((line) => line.split('\trefs/tags/')[1])
    .filter(Boolean)
}

function main(argv) {
  const kinds = { '--hotfix': 'hotfix', '--major': 'major' }
  if (argv.length > 1 || (argv.length === 1 && !Object.hasOwn(kinds, argv[0]))) {
    console.error('usage: release-version.mjs [--hotfix | --major]')
    return 2
  }
  try {
    const kind = argv.length === 1 ? kinds[/** @type {'--hotfix' | '--major'} */ (argv[0])] : 'release'
    console.log(nextVersion(remoteTags(), kind))
    return 0
  } catch (e) {
    console.error(`release-version: ${String(e.stderr || e.message).split('\n')[0]}`)
    return 2
  }
}

if (isMain(import.meta.url)) process.exitCode = main(process.argv.slice(2))
