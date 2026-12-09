// Sends today's share of the year-end gift email through the Access Admin mail gateway (Microsoft 365, no-reply mailbox).
//   node --env-file=.env scripts/send-gift-email-batch.mjs              (dry run: counts only)
//   node --env-file=.env scripts/send-gift-email-batch.mjs --apply      (sends up to 500 not yet sent today)
// Run once a day (see .github/workflows/gift-email.yml). Audience: active newsletter subscribers + NestLens users (not test accounts),
// never @labelnest.in, never unsubscribed. One row per address in website_gift_mail_sends, so nobody gets it twice and re-runs are safe.
import { neon } from '@neondatabase/serverless'
import { createHmac } from 'crypto'
import { html, text, SUBJECT } from './gift-email.mjs'

const CAMPAIGN = 'year-end-2026-email'
const DAILY_LIMIT = 500
const PAUSE_MS = 2200 // about 27 a minute, under Microsoft 365's 30 a minute
const NOT_BEFORE = Date.parse('2026-12-09T00:00:00+05:30')
const apply = process.argv.includes('--apply')
const sql = neon(process.env.NEON_DATABASE_URL || process.env.DATABASE_URL)
const base = 'https://labelnest.in'
const token = (e) => createHmac('sha256', process.env.JWT_SECRET).update(`unsub:${e}`).digest('hex').slice(0, 32)
// Strict enough for Microsoft 365: no leading, trailing or doubled dot in the part before the @ (it answers 400 to those).
const ok = (e) => /^[a-z0-9_%+'-]+(\.[a-z0-9_%+'-]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(e) && !e.endsWith('@labelnest.in')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

if (apply && Date.now() < NOT_BEFORE) { console.log('Before 9 Dec 2026 IST: nothing to send yet.'); process.exit(0) }
const url = process.env.MAIL_GATEWAY_URL, key = process.env.MAIL_GATEWAY_KEY
if (apply && (!url || !key)) { console.error('MAIL_GATEWAY_URL and MAIL_GATEWAY_KEY are required.'); process.exit(1) }

const subs = await sql`SELECT lower(email) AS e FROM website_newsletter_subscribers WHERE status = 'active'`
const off = new Set((await sql`SELECT lower(email) AS e FROM website_newsletter_subscribers WHERE status <> 'active'`).map((r) => r.e))
const users = await sql`SELECT lower(email) AS e FROM nl_users WHERE email IS NOT NULL AND NOT COALESCE(is_test_account, false)`
let sentRows = []
try { sentRows = await sql`SELECT email, sent_at FROM website_gift_mail_sends WHERE campaign = ${CAMPAIGN}` }
catch { if (apply) { console.error('Run node scripts/migrate.mjs first (website_gift_mail_sends is missing).'); process.exit(1) } }
const done = new Set(sentRows.map((r) => r.email))
const istDay = (d) => new Date(d.getTime() + 5.5 * 3.6e6).toISOString().slice(0, 10)
const today = istDay(new Date())
const sentToday = sentRows.filter((r) => istDay(new Date(r.sent_at)) === today).length
const all = new Set([...subs, ...users].map((r) => r.e).filter(ok))
const todo = [...all].filter((e) => !off.has(e) && !done.has(e)).sort()
const room = Math.max(0, DAILY_LIMIT - sentToday)
const today_batch = todo.slice(0, room)
console.log({ audience: all.size, unsubscribedSkipped: [...all].filter((e) => off.has(e)).length, alreadySent: done.size, sentToday, remaining: todo.length, sendingNow: today_batch.length, daysLeft: Math.ceil(todo.length / DAILY_LIMIT) })
if (!apply) { console.log('Dry run only. Add --apply to send.'); process.exit(0) }

// Refused addresses are remembered (the admin Gift email tab lists them). Created here so no separate migration step is needed.
if (apply) await sql`CREATE TABLE IF NOT EXISTS website_gift_mail_failures (campaign text NOT NULL, email text NOT NULL, error text, attempts int NOT NULL DEFAULT 1, last_attempt_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (campaign, email))`
let n = 0, failed = 0, inARow = 0
for (const e of today_batch) {
  const unsub = `${base}/unsubscribe?e=${encodeURIComponent(e)}&t=${token(e)}`
  const res = await fetch(`${url.replace(/\/$/, '')}/api/mail/bulk`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-gate-key': key },
    body: JSON.stringify({ app: 'website_admin', to: e, subject: SUBJECT, html: html().replaceAll('{{ params.unsub }}', unsub), text: text().replaceAll('{{ params.unsub }}', unsub) }),
    signal: AbortSignal.timeout(20000),
  }).catch((err) => ({ ok: false, status: 0, text: async () => String(err) }))
  if (!res.ok) {
    // One refused address (the gateway answers 502 for any refusal) must not block everyone behind it: skip it, try again tomorrow,
    // and stop only when several in a row fail (the gateway or mailbox itself is down, or a limit is reached).
    failed++; inARow++
    const why = (await res.text()).slice(0, 120)
    console.error('Refused one message', res.status, why)
    await sql`INSERT INTO website_gift_mail_failures (campaign, email, error) VALUES (${CAMPAIGN}, ${e}, ${`Refused (${res.status}): ${why}`})
              ON CONFLICT (campaign, email) DO UPDATE SET attempts = website_gift_mail_failures.attempts + 1, last_attempt_at = now(), error = EXCLUDED.error`.catch(() => {})
    if (inARow >= 5) { console.error('5 refusals in a row - stopping; re-run later to continue.'); break }
    await sleep(PAUSE_MS)
    continue
  }
  inARow = 0
  await sql`INSERT INTO website_gift_mail_sends (campaign, email) VALUES (${CAMPAIGN}, ${e}) ON CONFLICT DO NOTHING`
  n++
  if (n % 25 === 0) console.log(`${n}/${today_batch.length} sent`)
  await sleep(PAUSE_MS)
}
console.log('sent today', n, 'skipped', failed, 'remaining', todo.length - n)
