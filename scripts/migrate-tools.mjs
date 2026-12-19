// Run: node scripts/migrate-tools.mjs
// Free tools hub tables. Additive and safe to run twice (IF NOT EXISTS). Test on a Neon branch first: point NEON_DATABASE_URL at the branch.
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
const host = new URL(url).host
console.log('Target host:', host)

await sql`
  CREATE TABLE IF NOT EXISTS website_tool_groups (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code              TEXT NOT NULL UNIQUE,
    name              TEXT NOT NULL,
    group_type        TEXT NOT NULL,
    tool_ids          TEXT[] NOT NULL DEFAULT '{}',
    purpose           TEXT NOT NULL DEFAULT '',
    creator_name      TEXT NOT NULL,
    creator_role      TEXT NOT NULL DEFAULT '',
    creator_org       TEXT NOT NULL,
    creator_email     TEXT NOT NULL,
    creator_site      TEXT NOT NULL DEFAULT '',
    creator_location  TEXT NOT NULL DEFAULT '',
    creator_phone     TEXT NOT NULL DEFAULT '',
    expected_size     TEXT NOT NULL DEFAULT '',
    contact_consent   BOOLEAN NOT NULL DEFAULT false,
    status            TEXT NOT NULL DEFAULT 'pending',   -- pending (email not verified) | review (verified, personal email, waiting for LabelNest) | active | closed
    trust_flags       JSONB NOT NULL DEFAULT '{}',
    verify_token_hash TEXT,
    verify_expires_at TIMESTAMPTZ,
    verified_at       TIMESTAMPTZ,
    dash_token_hash   TEXT,
    response_limit    INT NOT NULL DEFAULT 500,
    milestones_sent   INT[] NOT NULL DEFAULT '{}',
    utm               JSONB NOT NULL DEFAULT '{}',
    ip_hash           TEXT,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`
await sql`CREATE INDEX IF NOT EXISTS website_tool_groups_dash_idx ON website_tool_groups (dash_token_hash)`
await sql`CREATE INDEX IF NOT EXISTS website_tool_groups_email_idx ON website_tool_groups (lower(creator_email))`

await sql`
  CREATE TABLE IF NOT EXISTS website_tool_results (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    token             TEXT NOT NULL UNIQUE,              -- unguessable key for the result page
    tool_id           TEXT NOT NULL,
    answers           JSONB NOT NULL,
    area_scores       JSONB NOT NULL,
    total             INT NOT NULL,
    max_score         INT NOT NULL,
    band              TEXT NOT NULL,
    group_id          UUID REFERENCES website_tool_groups(id) ON DELETE SET NULL,
    share_name        BOOLEAN NOT NULL DEFAULT false,    -- respondent ticked "show my name and organisation to the sender"
    respondent_name   TEXT,
    respondent_org    TEXT,
    benchmark_consent BOOLEAN NOT NULL DEFAULT false,
    name              TEXT,
    email             TEXT,
    unsub_token       TEXT,
    unsubscribed_at   TIMESTAMPTZ,
    utm               JSONB NOT NULL DEFAULT '{}',
    ip_hash           TEXT,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`
await sql`CREATE INDEX IF NOT EXISTS website_tool_results_group_idx ON website_tool_results (group_id)`
await sql`CREATE INDEX IF NOT EXISTS website_tool_results_tool_idx ON website_tool_results (tool_id, created_at DESC)`
await sql`CREATE INDEX IF NOT EXISTS website_tool_results_email_idx ON website_tool_results (lower(email)) WHERE email IS NOT NULL`

await sql`
  CREATE TABLE IF NOT EXISTS website_tool_emails (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    result_id  UUID NOT NULL REFERENCES website_tool_results(id) ON DELETE CASCADE,
    kind       TEXT NOT NULL,                             -- d0 | d1 | d2 | d5
    send_at    TIMESTAMPTZ NOT NULL,
    sent_at    TIMESTAMPTZ,
    attempts   INT NOT NULL DEFAULT 0,
    UNIQUE (result_id, kind)
  )`
await sql`CREATE INDEX IF NOT EXISTS website_tool_emails_due_idx ON website_tool_emails (send_at) WHERE sent_at IS NULL`

await sql`
  CREATE TABLE IF NOT EXISTS website_tool_waitlist (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email      TEXT NOT NULL,
    consent    BOOLEAN NOT NULL,
    list_key   TEXT NOT NULL DEFAULT 'orbit-v2',
    source     TEXT NOT NULL DEFAULT '',
    utm        JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`
await sql`CREATE UNIQUE INDEX IF NOT EXISTS website_tool_waitlist_uniq ON website_tool_waitlist (list_key, lower(email))`

await sql`
  CREATE TABLE IF NOT EXISTS website_tool_events (
    id         BIGSERIAL PRIMARY KEY,
    event      TEXT NOT NULL,
    tool_id    TEXT,
    group_code TEXT,
    utm        JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`
await sql`CREATE INDEX IF NOT EXISTS website_tool_events_idx ON website_tool_events (event, created_at DESC)`

await sql`
  CREATE TABLE IF NOT EXISTS website_tool_rate (
    key        TEXT NOT NULL,
    bucket     TIMESTAMPTZ NOT NULL,
    count      INT NOT NULL DEFAULT 0,
    PRIMARY KEY (key, bucket)
  )`

await sql`
  CREATE TABLE IF NOT EXISTS website_tool_deletions (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    token_hash  TEXT NOT NULL UNIQUE,
    email_hash  TEXT NOT NULL,
    email       TEXT NOT NULL,
    expires_at  TIMESTAMPTZ NOT NULL,
    confirmed_at TIMESTAMPTZ,
    removed_results INT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`

console.log('Free tools tables ready.')
