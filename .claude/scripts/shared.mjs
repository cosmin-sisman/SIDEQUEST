// Helpers shared by the scripts in this folder: the "run as a script" check that lets the
// tests import a script without starting its CLI, and a git runner.
import { execFileSync } from 'node:child_process'
import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** Two paths name the same file (Windows paths compare case-insensitively). */
export const samePath = (a, b) => (process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b)

/** True when the module at `url` (its `import.meta.url`) is the script node was started with. */
export const isMain = (url) => Boolean(process.argv[1]) && samePath(realpathSync(process.argv[1]), realpathSync(fileURLToPath(url)))

/** git's output in `cwd`, trimmed; throws when git fails. */
export function git(cwd, args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }).trim()
}
