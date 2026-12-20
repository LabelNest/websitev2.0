// Run: node scripts/migrate-site-stats.mjs
// Numbers strip and /numbers page. Additive and safe to run twice (IF NOT EXISTS). Test on a Neon branch first: point NEON_DATABASE_URL at the branch.
// Never run this against the main Neon database without a branch test.
import { neon } from '@neondatabase/serverless'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dir = dirname(fileURLToPath(import.meta.url))
if (!process.env.NEON_DATABASE_URL) {
  try {
    for (const line of readFileSync(join(__dir, '..', '.env'), 'utf8').split('\n')) {
      const t = line.trim()
      if (!t || t.startsWith('#')) continue
      const i = t.indexOf('=')
      if (i < 0) continue
      process.env[t.slice(0, i).trim()] = t.slice(i + 1).trim().replace(/^["']|["']$/g, '')
    }
  } catch { /* use process.env */ }
}
const url = process.env.NEON_DATABASE_URL
if (!url) { console.error('NEON_DATABASE_URL not set'); process.exit(1) }
const sql = neon(url)
console.log('Target host:', new URL(url).host)

// One row per number. value is typed by the team in /admin/stats, exactly as it should read ("163", "US$5.0M", "1,200+").
await sql`
  CREATE TABLE IF NOT EXISTS website_site_stats (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_name  TEXT NOT NULL DEFAULT 'Headline',
    label       TEXT NOT NULL,
    value       TEXT NOT NULL,
    note        TEXT NOT NULL DEFAULT '',
    sort_order  INT NOT NULL DEFAULT 100,
    in_strip    BOOLEAN NOT NULL DEFAULT FALSE,
    on_page     BOOLEAN NOT NULL DEFAULT TRUE,
    updated_by  TEXT,
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
  )`
// Page-level text: the "as of" date and the "How we count" copy.
await sql`
  CREATE TABLE IF NOT EXISTS website_site_stats_meta (
    key         TEXT PRIMARY KEY,
    value       TEXT NOT NULL DEFAULT '',
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
  )`
console.log('website_site_stats and website_site_stats_meta ready')
