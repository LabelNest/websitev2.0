import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { cleanAddress, validUnsubscribeToken } from '@/lib/unsubscribe'

// POST /api/unsubscribe  (form fields or JSON: e = address, t = signed token). Marks the address unsubscribed in
// website_newsletter_subscribers (inserting a row if the person was never a subscriber, so every later send skips them).
export async function POST(req: NextRequest) {
  let e = '', t = ''
  const type = req.headers.get('content-type') ?? ''
  if (type.includes('application/json')) {
    const b = (await req.json().catch(() => ({}))) as { e?: string; t?: string }
    e = b.e ?? ''; t = b.t ?? ''
  } else {
    const f = await req.formData().catch(() => null)
    e = String(f?.get('e') ?? ''); t = String(f?.get('t') ?? '')
  }
  const email = cleanAddress(e)
  if (!validUnsubscribeToken(email, t)) return NextResponse.json({ error: 'This link is not valid.' }, { status: 400 })
  await sql`
    INSERT INTO website_newsletter_subscribers (email, source, status, unsubscribed_at)
    VALUES (${email}, 'unsubscribe-link', 'unsubscribed', NOW())
    ON CONFLICT (email) DO UPDATE SET status = 'unsubscribed', unsubscribed_at = NOW(), updated_at = NOW()`
  if (type.includes('application/json')) return NextResponse.json({ ok: true })
  return NextResponse.redirect(new URL('/unsubscribe?done=1', req.url), 303)
}
