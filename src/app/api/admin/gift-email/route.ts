import { NextRequest, NextResponse } from 'next/server'
import { getAdminFromCookies } from '@/lib/auth'
import { sql } from '@/lib/db'
import { loadGiftRows, type GiftStatus } from '@/lib/gift-audience'

const PAGE = 200
const DAILY_LIMIT = 500 // keep in step with scripts/send-gift-email-batch.mjs

// GET /api/admin/gift-email?status=all|sent|pending|refused|skipped&q=text&offset=0
// Read-only: who the year-end gift email has gone to, who is still waiting, and who was skipped or refused.
export async function GET(req: NextRequest) {
  const admin = await getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const status = req.nextUrl.searchParams.get('status') || 'all'
  const q = (req.nextUrl.searchParams.get('q') || '').trim().toLowerCase()
  const offset = Math.max(0, parseInt(req.nextUrl.searchParams.get('offset') || '0', 10) || 0)

  const all = await loadGiftRows()
  const count = (s: GiftStatus) => all.filter((r) => r.status === s).length
  const istDay = (iso: string) => new Date(new Date(iso).getTime() + 5.5 * 3.6e6).toISOString().slice(0, 10)
  const today = istDay(new Date().toISOString())
  const sentRows = all.filter((r) => r.status === 'sent' && r.at)
  const lastSentAt = sentRows.reduce<string | null>((m, r) => (!m || (r.at as string) > m ? (r.at as string) : m), null)

  let claims = { total: 0, emailed: 0 }
  try {
    const c = await sql`SELECT count(*)::int AS total, count(*) FILTER (WHERE email_sent_at IS NOT NULL)::int AS emailed FROM website_gift_claims`
    claims = { total: c[0].total as number, emailed: c[0].emailed as number }
  } catch { /* table missing: leave zeros */ }

  const pending = count('pending') + count('refused')
  const summary = {
    audience: all.length - count('unsubscribed') - count('invalid'),
    sent: sentRows.length,
    sentToday: sentRows.filter((r) => istDay(r.at as string) === today).length,
    dailyLimit: DAILY_LIMIT,
    pending: count('pending'),
    refused: count('refused'),
    unsubscribed: count('unsubscribed'),
    invalid: count('invalid'),
    daysLeft: Math.ceil(pending / DAILY_LIMIT),
    lastSentAt,
    claims,
  }

  const wanted: GiftStatus[] | null =
    status === 'sent' ? ['sent'] : status === 'pending' ? ['pending'] : status === 'refused' ? ['refused']
    : status === 'skipped' ? ['unsubscribed', 'invalid'] : null
  let list = all.filter((r) => (!wanted || wanted.includes(r.status)) && (!q || r.email.includes(q)))
  list = list.sort((a, b) => (a.at && b.at ? (a.at < b.at ? 1 : -1) : a.at ? -1 : b.at ? 1 : a.email.localeCompare(b.email)))
  return NextResponse.json({ summary, total: list.length, offset, rows: list.slice(offset, offset + PAGE) })
}
