import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { allow, cleanEmail, humanOk, ipHash, sha256, SITE, token } from '@/lib/tools/server'
import { emailDeleteConfirm, sendMail } from '@/lib/tools/mail'

// Deletion request. A confirmation link goes to the address first, so nobody can delete someone else's results by typing their email.
// The answer is the same whether or not anything is stored under that address.
export async function POST(req: NextRequest) {
  try {
    const b = (await req.json()) as Record<string, unknown>
    if (!(await humanOk(b, req))) return NextResponse.json({ error: 'Please try again.' }, { status: 400 })
    const email = cleanEmail(b.email)
    if (!email) return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 })
    if (!(await allow(`del-ip:${ipHash(req)}`, 5, 3600)) || !(await allow(`del-addr:${email}`, 3, 86400))) return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    const t = token()
    await sql`INSERT INTO website_tool_deletions (token_hash, email_hash, email, expires_at) VALUES (${sha256(t)}, ${sha256(email)}, ${email}, ${new Date(Date.now() + 86400000).toISOString()})`
    const m = emailDeleteConfirm(`${SITE}/api/tools/delete/confirm?t=${t}`)
    await sendMail(email, m.subject, m.html, m.text, { bcc: false })
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[tools/delete]', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
