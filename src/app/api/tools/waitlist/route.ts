import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { allow, cleanEmail, clip, humanOk, ipHash, readUtm, recordEvent } from '@/lib/tools/server'
import { emailWaitlist, sendMail } from '@/lib/tools/mail'

// Orbit v2.0 waitlist. Needs the consent tick; stores the email, the page it came from and the UTM data.
export async function POST(req: NextRequest) {
  try {
    const b = (await req.json()) as Record<string, unknown>
    if (!(await humanOk(b, req))) return NextResponse.json({ error: 'Please try again.' }, { status: 400 })
    const email = cleanEmail(b.email)
    if (!email) return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 })
    if (b.consent !== true) return NextResponse.json({ error: 'Please tick the box so we may email you about v2.0.' }, { status: 400 })
    if (!(await allow(`wl-ip:${ipHash(req)}`, 10, 3600)) || !(await allow(`wl-addr:${email}`, 3, 86400))) return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    const utm = readUtm(b.utm)
    const rows = (await sql`
      INSERT INTO website_tool_waitlist (email, consent, source, utm) VALUES (${email}, true, ${clip(b.source, 120)}, ${JSON.stringify(utm)}::jsonb)
      ON CONFLICT (list_key, lower(email)) DO NOTHING RETURNING id`) as Array<{ id: string }>
    if (rows.length > 0) {
      const m = emailWaitlist()
      await sendMail(email, m.subject, m.html, m.text)
    }
    await recordEvent('waitlist_joined', null, null, utm)
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[tools/waitlist]', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
