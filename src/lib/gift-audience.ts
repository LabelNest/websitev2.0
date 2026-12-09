import { sql } from '@/lib/db'

// Who the year-end gift email goes to and what happened to each address. The audience rules are the same ones
// scripts/send-gift-email-batch.mjs uses (active newsletter subscribers + NestLens users that are not test accounts,
// never @labelnest.in, never unsubscribed); keep the two in step.
export const GIFT_CAMPAIGN = 'year-end-2026-email'

// Strict enough for Microsoft 365: no leading, trailing or doubled dot before the @.
export const validGiftAddress = (e: string) =>
  /^[a-z0-9_%+'-]+(\.[a-z0-9_%+'-]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(e) && !e.endsWith('@labelnest.in')

export type GiftStatus = 'sent' | 'pending' | 'refused' | 'unsubscribed' | 'invalid'
export interface GiftRow { email: string; status: GiftStatus; at: string | null; note: string | null }

export async function loadGiftRows(): Promise<GiftRow[]> {
  const subs = await sql`SELECT lower(email) AS e FROM website_newsletter_subscribers WHERE status = 'active'`
  const offRows = await sql`SELECT lower(email) AS e, unsubscribed_at AS at FROM website_newsletter_subscribers WHERE status <> 'active'`
  const users = await sql`SELECT lower(email) AS e FROM nl_users WHERE email IS NOT NULL AND NOT COALESCE(is_test_account, false)`
  const sent = await sql`SELECT lower(email) AS e, sent_at FROM website_gift_mail_sends WHERE campaign = ${GIFT_CAMPAIGN}`
  let failed: { e: string; at: string; error: string | null }[] = []
  try { failed = (await sql`SELECT lower(email) AS e, last_attempt_at AS at, error FROM website_gift_mail_failures WHERE campaign = ${GIFT_CAMPAIGN}`) as typeof failed } catch { /* the sender creates this table on its first run */ }

  const off = new Set(offRows.map((r) => r.e as string))
  const offAt = new Map(offRows.map((r) => [r.e as string, r.at ? new Date(r.at as string).toISOString() : null]))
  const sentAt = new Map(sent.map((r) => [r.e as string, new Date(r.sent_at as string).toISOString()]))
  const refusedBy = new Map(failed.map((r) => [r.e, r]))
  const everyone = new Set<string>([...subs, ...users].map((r) => r.e as string).filter(Boolean))
  for (const e of sentAt.keys()) everyone.add(e)

  const rows: GiftRow[] = []
  for (const email of everyone) {
    if (email.endsWith('@labelnest.in')) continue
    if (sentAt.has(email)) { rows.push({ email, status: 'sent', at: sentAt.get(email)!, note: off.has(email) ? 'Unsubscribed' + (offAt.get(email) ? ' on ' + offAt.get(email)!.slice(0, 10) : '') : null }); continue }
    if (off.has(email)) { rows.push({ email, status: 'unsubscribed', at: null, note: 'Unsubscribed: never mailed' }); continue }
    if (!validGiftAddress(email)) { rows.push({ email, status: 'invalid', at: null, note: 'Not a valid address: skipped' }); continue }
    const f = refusedBy.get(email)
    if (f) { rows.push({ email, status: 'refused', at: new Date(f.at).toISOString(), note: f.error }); continue }
    rows.push({ email, status: 'pending', at: null, note: null })
  }
  return rows
}
