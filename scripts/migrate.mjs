// Run: node scripts/migrate.mjs
// Creates all website_* tables in Neon (safe to run multiple times — uses IF NOT EXISTS)

import { neon } from '@neondatabase/serverless'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dir = dirname(fileURLToPath(import.meta.url))

// Load .env manually (no dotenv dep needed)
const envPath = join(__dir, '..', '.env')
try {
  const envContent = readFileSync(envPath, 'utf8')
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIdx = trimmed.indexOf('=')
    if (eqIdx < 0) continue
    const key = trimmed.slice(0, eqIdx).trim()
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '')
    process.env[key] = val
  }
} catch { /* .env not found — use existing process.env */ }

const url = process.env.NEON_DATABASE_URL
if (!url) { console.error('NEON_DATABASE_URL not set'); process.exit(1) }

const sql = neon(url)

async function migrate() {
  console.log('Running website migration...')

  await sql`
    CREATE TABLE IF NOT EXISTS website_admin_users (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email       TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      is_active   BOOLEAN NOT NULL DEFAULT true,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_briefings (
      id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug             TEXT NOT NULL UNIQUE,
      title            TEXT NOT NULL,
      summary          TEXT NOT NULL DEFAULT '',
      content          TEXT NOT NULL DEFAULT '',
      scope            TEXT NOT NULL DEFAULT '',
      date             DATE NOT NULL DEFAULT CURRENT_DATE,
      read_time        TEXT NOT NULL DEFAULT '5 min read',
      author_name      TEXT NOT NULL DEFAULT 'LabelNest',
      author_role      TEXT NOT NULL DEFAULT '',
      author_department TEXT NOT NULL DEFAULT '',
      cover_image      TEXT,
      hero_image       TEXT,
      is_featured      BOOLEAN NOT NULL DEFAULT false,
      created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_team_members (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name        TEXT NOT NULL,
      role        TEXT NOT NULL,
      department  TEXT NOT NULL DEFAULT '',
      bio         TEXT,
      linkedin_url TEXT,
      image_url   TEXT,
      sort_order  INTEGER NOT NULL DEFAULT 0,
      is_active   BOOLEAN NOT NULL DEFAULT true,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_alumni (
      id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name            TEXT NOT NULL,
      role            TEXT NOT NULL,
      department      TEXT NOT NULL DEFAULT '',
      cohort          TEXT,
      image_url       TEXT,
      linkedin_url    TEXT,
      now_at_company  TEXT,
      now_at_role     TEXT,
      now_at_url      TEXT,
      update_token    TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
      is_active       BOOLEAN NOT NULL DEFAULT true,
      created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_fellows (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name        TEXT NOT NULL,
      role        TEXT NOT NULL,
      cohort      TEXT NOT NULL DEFAULT '',
      department  TEXT,
      image_url   TEXT,
      linkedin_url TEXT,
      is_active   BOOLEAN NOT NULL DEFAULT true,
      sort_order  INTEGER NOT NULL DEFAULT 0,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  // Team member / fellow profile pages (slug, email, expertise tags, quote)
  await sql`ALTER TABLE website_team_members ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE`.catch(()=>{})
  await sql`ALTER TABLE website_team_members ADD COLUMN IF NOT EXISTS email TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_team_members ADD COLUMN IF NOT EXISTS expertise TEXT[]`.catch(()=>{})
  await sql`ALTER TABLE website_team_members ADD COLUMN IF NOT EXISTS quote TEXT`.catch(()=>{})
  await sql`UPDATE website_team_members SET slug = lower(regexp_replace(name, '[^a-zA-Z0-9]+', '-', 'g')) WHERE slug IS NULL`

  // updated_at was referenced by the admin PUT routes but never added to these tables —
  // every edit was failing silently (route threw, frontend didn't check response.ok)
  await sql`ALTER TABLE website_team_members ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`.catch(()=>{})
  await sql`ALTER TABLE website_briefings ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`.catch(()=>{})
  await sql`ALTER TABLE website_job_openings ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`.catch(()=>{})
  await sql`ALTER TABLE website_legal_documents ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`.catch(()=>{})

  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE`.catch(()=>{})
  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS bio TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS email TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS expertise TEXT[]`.catch(()=>{})
  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS quote TEXT`.catch(()=>{})
  // 'active' = current cohort member, 'completed' = moved on but stays visible/permanent on /team
  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active'`.catch(()=>{})
  await sql`ALTER TABLE website_fellows ADD CONSTRAINT website_fellows_status_check CHECK (status IN ('active','completed'))`.catch(()=>{})
  await sql`UPDATE website_fellows SET slug = lower(regexp_replace(name, '[^a-zA-Z0-9]+', '-', 'g')) WHERE slug IS NULL`

  await sql`
    CREATE TABLE IF NOT EXISTS website_interns (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name        TEXT NOT NULL,
      role        TEXT NOT NULL,
      cohort      TEXT NOT NULL DEFAULT '',
      image_url   TEXT,
      linkedin_url TEXT,
      slug        TEXT UNIQUE,
      is_active   BOOLEAN NOT NULL DEFAULT true,
      sort_order  INTEGER NOT NULL DEFAULT 0,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_products (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug        TEXT NOT NULL UNIQUE,
      name        TEXT NOT NULL,
      tagline     TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      status      TEXT NOT NULL DEFAULT 'live',
      url         TEXT,
      sort_order  INTEGER NOT NULL DEFAULT 0
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_job_openings (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title       TEXT NOT NULL,
      department  TEXT NOT NULL DEFAULT '',
      type        TEXT NOT NULL DEFAULT 'Full-time',
      location    TEXT NOT NULL DEFAULT 'Bangalore, India',
      complexity  TEXT NOT NULL DEFAULT 'Mid',
      apply_url   TEXT NOT NULL DEFAULT '',
      is_active   BOOLEAN NOT NULL DEFAULT true,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_legal_documents (
      id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug             TEXT NOT NULL UNIQUE,
      title            TEXT NOT NULL,
      intro            TEXT NOT NULL DEFAULT '',
      body_markdown    TEXT NOT NULL DEFAULT '',
      version          TEXT NOT NULL DEFAULT '1.0',
      effective_date   DATE NOT NULL DEFAULT CURRENT_DATE,
      last_updated     DATE NOT NULL DEFAULT CURRENT_DATE
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_page_seo (
      page_path   TEXT PRIMARY KEY,
      title       TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      og_image    TEXT,
      keywords    TEXT
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS website_newsletter_subscribers (
      id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email            TEXT NOT NULL UNIQUE,
      name             TEXT,
      source           TEXT NOT NULL DEFAULT 'website',
      status           TEXT NOT NULL DEFAULT 'active',
      subscribed_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      unsubscribed_at  TIMESTAMPTZ,
      created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  // Add missing columns to existing deployments (safe — IF NOT EXISTS)
  await sql`ALTER TABLE website_newsletter_subscribers ADD COLUMN IF NOT EXISTS name TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_subscribers ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active'`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_subscribers ADD COLUMN IF NOT EXISTS unsubscribed_at TIMESTAMPTZ`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_subscribers ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_subscribers ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`.catch(()=>{})

  // Newsletter campaigns — one row per send. Was previously only created by
  // scripts/seed.mjs, not this canonical migration script; added here too so
  // fresh deployments via migrate.mjs get it.
  await sql`
    CREATE TABLE IF NOT EXISTS website_newsletter_campaigns (
      id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      subject          TEXT NOT NULL,
      template_name    TEXT,
      html_content     TEXT,
      recipient_count  INTEGER DEFAULT 0,
      recipient_filter TEXT DEFAULT 'all',
      brevo_message_id TEXT,
      status           TEXT DEFAULT 'sent',
      error_message    TEXT,
      sent_by          TEXT,
      sent_at          TIMESTAMPTZ,
      created_at       TIMESTAMPTZ DEFAULT NOW(),
      updated_at       TIMESTAMPTZ DEFAULT NOW()
    )
  `

  // One row per (campaign, subscriber) — needed because Brevo's per-recipient
  // messageId is what open/click webhook events key off of (via message-id),
  // and this is the rollup used for CTR without re-aggregating raw events
  // every time. status progresses sent -> delivered -> opened -> clicked as
  // webhook events arrive (see /api/webhooks/brevo).
  await sql`
    CREATE TABLE IF NOT EXISTS website_newsletter_recipients (
      id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      campaign_id    UUID NOT NULL REFERENCES website_newsletter_campaigns(id) ON DELETE CASCADE,
      subscriber_id  UUID REFERENCES website_newsletter_subscribers(id) ON DELETE SET NULL,
      email          TEXT NOT NULL,
      message_id     TEXT,
      status         TEXT NOT NULL DEFAULT 'sent',
      open_count     INTEGER NOT NULL DEFAULT 0,
      click_count    INTEGER NOT NULL DEFAULT 0,
      first_opened_at TIMESTAMPTZ,
      last_opened_at  TIMESTAMPTZ,
      first_clicked_at TIMESTAMPTZ,
      last_clicked_at  TIMESTAMPTZ,
      created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (campaign_id, email)
    )
  `
  await sql`CREATE INDEX IF NOT EXISTS idx_newsletter_recipients_message_id ON website_newsletter_recipients(message_id)`.catch(()=>{})
  await sql`CREATE INDEX IF NOT EXISTS idx_newsletter_recipients_campaign ON website_newsletter_recipients(campaign_id)`.catch(()=>{})

  // Raw open/click event log — was scaffolded in seed.mjs but never wired to
  // any application code. Reused here (with message_id/user_agent added) as
  // the audit trail behind website_newsletter_recipients' rollup counters.
  await sql`
    CREATE TABLE IF NOT EXISTS website_newsletter_opens (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      campaign_id   UUID REFERENCES website_newsletter_campaigns(id) ON DELETE CASCADE,
      subscriber_id UUID,
      opened_at     TIMESTAMPTZ DEFAULT NOW()
    )
  `
  await sql`ALTER TABLE website_newsletter_opens ADD COLUMN IF NOT EXISTS message_id TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_opens ADD COLUMN IF NOT EXISTS email TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_opens ADD COLUMN IF NOT EXISTS user_agent TEXT`.catch(()=>{})

  await sql`
    CREATE TABLE IF NOT EXISTS website_newsletter_clicks (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      campaign_id   UUID REFERENCES website_newsletter_campaigns(id) ON DELETE CASCADE,
      subscriber_id UUID,
      url           TEXT,
      clicked_at    TIMESTAMPTZ DEFAULT NOW()
    )
  `
  await sql`ALTER TABLE website_newsletter_clicks ADD COLUMN IF NOT EXISTS message_id TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_clicks ADD COLUMN IF NOT EXISTS email TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_newsletter_clicks ADD COLUMN IF NOT EXISTS user_agent TEXT`.catch(()=>{})

  console.log('✓ website_newsletter_campaigns / recipients / opens / clicks created')

  // Add missing columns to website_submissions
  await sql`ALTER TABLE website_submissions ADD COLUMN IF NOT EXISTS phone TEXT`.catch(()=>{})
  await sql`ALTER TABLE website_submissions ADD COLUMN IF NOT EXISTS metadata JSONB`.catch(()=>{})
  await sql`ALTER TABLE website_submissions ADD COLUMN IF NOT EXISTS is_read BOOLEAN NOT NULL DEFAULT false`.catch(()=>{})
  await sql`ALTER TABLE website_submissions ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`.catch(()=>{})

  await sql`
    CREATE TABLE IF NOT EXISTS website_submissions (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name        TEXT NOT NULL,
      email       TEXT NOT NULL,
      subject     TEXT NOT NULL DEFAULT '',
      message     TEXT NOT NULL,
      category    TEXT NOT NULL DEFAULT 'contact',
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `

  // Admin focal-point/zoom repositioning for photos (drag+zoom in /admin).
  // Position defaults match each image's pre-existing hardcoded CSS crop
  // (people photos were object-top, briefing images were centered) so
  // existing rows render identically until an admin adjusts them.
  await sql`ALTER TABLE website_team_members ADD COLUMN IF NOT EXISTS image_position TEXT NOT NULL DEFAULT '50% 0%'`.catch(()=>{})
  await sql`ALTER TABLE website_team_members ADD COLUMN IF NOT EXISTS image_zoom NUMERIC NOT NULL DEFAULT 1`.catch(()=>{})
  await sql`ALTER TABLE website_alumni ADD COLUMN IF NOT EXISTS image_position TEXT NOT NULL DEFAULT '50% 0%'`.catch(()=>{})
  await sql`ALTER TABLE website_alumni ADD COLUMN IF NOT EXISTS image_zoom NUMERIC NOT NULL DEFAULT 1`.catch(()=>{})
  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS image_position TEXT NOT NULL DEFAULT '50% 0%'`.catch(()=>{})
  await sql`ALTER TABLE website_fellows ADD COLUMN IF NOT EXISTS image_zoom NUMERIC NOT NULL DEFAULT 1`.catch(()=>{})
  await sql`ALTER TABLE website_interns ADD COLUMN IF NOT EXISTS image_position TEXT NOT NULL DEFAULT '50% 0%'`.catch(()=>{})
  await sql`ALTER TABLE website_interns ADD COLUMN IF NOT EXISTS image_zoom NUMERIC NOT NULL DEFAULT 1`.catch(()=>{})
  await sql`ALTER TABLE website_briefings ADD COLUMN IF NOT EXISTS cover_image_position TEXT NOT NULL DEFAULT '50% 50%'`.catch(()=>{})
  await sql`ALTER TABLE website_briefings ADD COLUMN IF NOT EXISTS cover_image_zoom NUMERIC NOT NULL DEFAULT 1`.catch(()=>{})
  await sql`ALTER TABLE website_briefings ADD COLUMN IF NOT EXISTS hero_image_position TEXT NOT NULL DEFAULT '50% 50%'`.catch(()=>{})
  await sql`ALTER TABLE website_briefings ADD COLUMN IF NOT EXISTS hero_image_zoom NUMERIC NOT NULL DEFAULT 1`.catch(()=>{})
  console.log('✓ image_position/image_zoom columns added')

  // Newsletter signup tracking: one row per form submission (never merged), so a person
  // who signs up from several places keeps every origin. `lists` on the subscriber row is
  // the segregation key (report-series, general, signal-waitlist).
  await sql`ALTER TABLE website_newsletter_subscribers ADD COLUMN IF NOT EXISTS lists TEXT[] NOT NULL DEFAULT '{}'`
  await sql`
    CREATE TABLE IF NOT EXISTS website_newsletter_signups (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      subscriber_id UUID REFERENCES website_newsletter_subscribers(id) ON DELETE SET NULL,
      email         TEXT NOT NULL,
      list_key      TEXT NOT NULL,
      form_id       TEXT NOT NULL,
      page_path     TEXT,
      referrer      TEXT,
      utm_source    TEXT,
      utm_medium    TEXT,
      utm_campaign  TEXT,
      utm_term      TEXT,
      utm_content   TEXT,
      user_agent    TEXT,
      is_new        BOOLEAN NOT NULL DEFAULT false,
      created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`
  await sql`CREATE INDEX IF NOT EXISTS idx_website_newsletter_signups_email ON website_newsletter_signups (email)`
  await sql`CREATE INDEX IF NOT EXISTS idx_website_newsletter_signups_list ON website_newsletter_signups (list_key, created_at DESC)`
  console.log('✓ newsletter signup tracking')

  // Editable copy for the redesigned pages. One row per saved field; a missing row means the default in src/lib/siteContent.ts.
  await sql`
    CREATE TABLE IF NOT EXISTS website_content (
      key        TEXT PRIMARY KEY,
      value      JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_by TEXT
    )`
  await sql`
    CREATE TABLE IF NOT EXISTS website_content_history (
      id         BIGSERIAL PRIMARY KEY,
      key        TEXT NOT NULL,
      old_value  JSONB,
      new_value  JSONB,
      changed_by TEXT,
      changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`
  await sql`CREATE INDEX IF NOT EXISTS idx_website_content_history_key ON website_content_history (key, changed_at DESC)`
  console.log('✓ editable site content')

  await sql`
    CREATE TABLE IF NOT EXISTS website_gift_claims (
      id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      campaign         TEXT NOT NULL,
      email            TEXT NOT NULL,
      discount_percent INT  NOT NULL,
      atlas_months     INT  NOT NULL,
      coupon_code      TEXT NOT NULL UNIQUE,
      expires_at       TIMESTAMPTZ NOT NULL,
      ip_hash          TEXT,
      created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (campaign, email)
    )`
  await sql`CREATE INDEX IF NOT EXISTS idx_website_gift_claims_ip ON website_gift_claims (campaign, ip_hash)`
  // One row per (campaign, address) the year-end gift email was sent to: stops anyone getting it twice and
  // lets the daily sender count how many went out today.
  await sql`
    CREATE TABLE IF NOT EXISTS website_gift_mail_sends (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      campaign      TEXT NOT NULL,
      email         TEXT NOT NULL,
      sent_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (campaign, email)
    )`
  await sql`ALTER TABLE website_gift_claims ADD COLUMN IF NOT EXISTS email_sent_at TIMESTAMPTZ`
  console.log('✓ year-end gift claims')

  console.log('✓ All website_* tables created (or already existed)')
  console.log('')
  console.log('Next: seed an admin user by running:')
  console.log('  node scripts/seed-admin.mjs your@email.com yourpassword')
}

migrate().catch(e => { console.error(e); process.exit(1) })
