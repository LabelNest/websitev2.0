import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { allow, cleanEmail, humanOk, ipHash, sha256, SITE, token } from '@/lib/tools/server'
import { emailRecover, sendMail } from '@/lib/tools/mail'

// A sender who lost their dashboard link asks for a fresh one. It goes only to the verified creator email, and the old link stops working.
// The answer is the same whether or not the email exists, so this cannot be used to find out who has a group.
export async function POST(req: NextRequest) {
  try {
    const b = (await req.json()) as Record<string, unknown>
    if (!(await humanOk(b, req))) return NextResponse.json({ error: 'Please try again.' }, { status: 400 })
    const email = cleanEmail(b.email)
    if (!email) return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 })
    if (!(await allow(`recover-ip:${ipHash(req)}`, 5, 3600)) || !(await allow(`recover-addr:${email}`, 3, 86400))) return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    const groups = (await sql`SELECT id, name, creator_name FROM website_tool_groups WHERE lower(creator_email) = ${email} AND verified_at IS NOT NULL AND status IN ('active','review') ORDER BY created_at DESC LIMIT 5`) as Array<{ id: string; name: string; creator_name: string }>
    for (const g of groups) {
      const dash = token(32)
      await sql`UPDATE website_tool_groups SET dash_token_hash = ${sha256(dash)} WHERE id = ${g.id}`
      const m = emailRecover(g.creator_name, g.name, `${SITE}/d/${dash}`)
      await sendMail(email, m.subject, m.html, m.text, { bcc: false })
    }
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[tools/groups/recover]', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
