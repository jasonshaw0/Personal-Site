import { execSync } from 'node:child_process'

// The commit the site was built from, shown in the footers. Cloudflare Workers Builds
// provides it in WORKERS_CI_COMMIT_SHA; local builds ask git. Empty when neither is available.
export function siteCommit() {
  if (process.env.WORKERS_CI_COMMIT_SHA) return process.env.WORKERS_CI_COMMIT_SHA
  try { return execSync('git rev-parse HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() }
  catch { return '' }
}
