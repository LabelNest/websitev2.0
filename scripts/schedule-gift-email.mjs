// Schedules the year-end gift email through Brevo for a fixed send time (Brevo holds scheduled mail up to 72h ahead).
//   node --env-file=.env scripts/schedule-gift-email.mjs --at 2026-12-10T14:00:00+05:30            (dry run: counts only)
//   node --env-file=.env scripts/schedule-gift-email.mjs --at 2026-12-10T14:00:00+05:30 --apply     (schedules)
// Audience: active newsletter subscribers + NestLens users (not test accounts), never @labelnest.in, never unsubscribed.
// Idempotent: website_gift_mail_sends has one row per (campaign, address), so a re-run only schedules who is missing.
import { neon } from '@neondatabase/serverless'
import { createHmac } from 'crypto'
import { html, text, SUBJECT } from './gift-email.mjs'

const CAMPAIGN = 'year-end-2026-email'
const BATCH = 50
const arg = (k) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : undefined }
const at = arg('--at'), apply = process.argv.includes('--apply')
if (!at || Number.isNaN(Date.parse(at))) { console.error('Give --at <ISO time with offset>'); process.exit(1) }
const hours = (Date.parse(at) - Date.now()) / 3.6e6
if (hours <= 0 || hours > 72) { console.error(`Send time must be 0-72h from now (Brevo limit); it is ${hours.toFixed(1)}h`); process.exit(1) }
const sql = neon(process.env.NEON_DATABASE_URL || process.env.DATABASE_URL)
const base = 'https://labelnest.in'
const token = (e) => createHmac('sha256', process.env.JWT_SECRET).update(`unsub:${e}`).digest('hex').slice(0, 32)
const ok = (e) => /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(e) && !e.endsWith('@labelnest.in')

const subs = await sql`SELECT lower(email) AS e FROM website_newsletter_subscribers WHERE status = 'active'`
const off = new Set((await sql`SELECT lower(email) AS e FROM website_newsletter_subscribers WHERE status <> 'active'`).map((r) => r.e))
const users = await sql`SELECT lower(email) AS e FROM nl_users WHERE email IS NOT NULL AND NOT COALESCE(is_test_account, false)`
let doneRows = []
try { doneRows = await sql`SELECT email FROM website_gift_mail_sends WHERE campaign = ${CAMPAIGN}` }
catch (e) { if (apply) { console.error('Run node scripts/migrate.mjs first (website_gift_mail_sends is missing).'); process.exit(1) } }
const done = new Set(doneRows.map((r) => r.email))
const all = new Set([...subs, ...users].map((r) => r.e).filter(ok))
const todo = [...all].filter((e) => !off.has(e) && !done.has(e)).sort()
console.log({ audience: all.size, unsubscribedSkipped: [...all].filter((e) => off.has(e)).length, alreadyScheduled: done.size, toSchedule: todo.length, batches: Math.ceil(todo.length / BATCH), at })
if (!apply) { console.log('Dry run only. Add --apply to schedule.'); process.exit(0) }

let n = 0
for (let i = 0; i < todo.length; i += BATCH) {
  const batch = todo.slice(i, i + BATCH)
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'LabelNest', email: 'no-reply@labelnest.in' }, subject: SUBJECT, htmlContent: html(), textContent: text(),
      scheduledAt: new Date(at).toISOString(), tags: [CAMPAIGN],
      messageVersions: batch.map((e) => ({ to: [{ email: e }], params: { unsub: `${base}/unsubscribe?e=${encodeURIComponent(e)}&t=${token(e)}` } })),
    }),
  })
  if (!res.ok) { console.error('Brevo refused batch', i / BATCH + 1, res.status, (await res.text()).slice(0, 300)); break }
  const data = await res.json().catch(() => ({}))
  const ids = Array.isArray(data.messageIds) ? data.messageIds : []
  for (let j = 0; j < batch.length; j++) {
    await sql`INSERT INTO website_gift_mail_sends (campaign, email, scheduled_for, message_id) VALUES (${CAMPAIGN}, ${batch[j]}, ${new Date(at).toISOString()}, ${ids[j] ?? data.batchId ?? null}) ON CONFLICT DO NOTHING`
  }
  n += batch.length
  console.log(`batch ${i / BATCH + 1}: ${batch.length} scheduled (${n}/${todo.length})`)
}
console.log('done', n)
