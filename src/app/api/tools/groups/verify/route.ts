import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { sha256, SITE, token } from '@/lib/tools/server'
import { emailGroupLive, sendMail } from '@/lib/tools/mail'

// The one-time link from the verification email. Confirms the email, creates the PRIVATE dashboard token (only its hash is stored), emails
// both links, and opens the dashboard. A work-email group goes live now; a personal-email group waits in review (the dashboard already works).
export async function GET(req: NextRequest) {
  const t = req.nextUrl.searchParams.get('t') ?? ''
  const fail = () => NextResponse.redirect(`${SITE}/tools/groups/new?expired=1`, 302)
  if (!t) return fail()
  try {
    const rows = (await sql`SELECT id, code, name, creator_name, creator_email, trust_flags, verify_expires_at FROM website_tool_groups WHERE verify_token_hash = ${sha256(t)} AND verified_at IS NULL`) as Array<{ id: string; code: string; name: string; creator_name: string; creator_email: string; trust_flags: { personalMail?: boolean }; verify_expires_at: string }>
    const g = rows[0]
    if (!g || new Date(g.verify_expires_at).getTime() < Date.now()) return fail()
    const dash = token(32)
    const review = g.trust_flags?.personalMail === true
    await sql`UPDATE website_tool_groups SET verified_at = NOW(), status = ${review ? 'review' : 'active'}, dash_token_hash = ${sha256(dash)}, verify_token_hash = NULL WHERE id = ${g.id}`
    const m = emailGroupLive(g.creator_name, g.name, `${SITE}/t/${g.code}`, `${SITE}/d/${dash}`, review)
    await sendMail(g.creator_email, m.subject, m.html, m.text)
    return NextResponse.redirect(`${SITE}/d/${dash}?new=1`, 302)
  } catch (e) {
    console.error('[tools/groups/verify]', e instanceof Error ? e.message : e)
    return fail()
  }
}
