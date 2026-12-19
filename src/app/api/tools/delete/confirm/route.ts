import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { sha256, SITE } from '@/lib/tools/server'

// Confirms a deletion: removes every result stored against that email (follow-up emails go with them, by cascade), the waitlist row, and any group created from it
// is closed with its creator details cleared. The request row keeps only a hash of the email.
export async function GET(req: NextRequest) {
  const t = req.nextUrl.searchParams.get('t') ?? ''
  try {
    const rows = (await sql`SELECT id, email FROM website_tool_deletions WHERE token_hash = ${sha256(t)} AND confirmed_at IS NULL AND expires_at > NOW()`) as Array<{ id: string; email: string }>
    const r = rows[0]
    if (!r) return NextResponse.redirect(`${SITE}/tools/delete?done=0`, 302)
    const removed = (await sql`DELETE FROM website_tool_results WHERE lower(email) = ${r.email} RETURNING id`) as Array<{ id: string }>
    await sql`DELETE FROM website_tool_waitlist WHERE lower(email) = ${r.email}`
    await sql`UPDATE website_tool_groups SET status = 'closed', creator_name = 'Deleted', creator_email = ${'deleted-' + sha256(r.email).slice(0, 12) + '@deleted.invalid'}, creator_phone = '', dash_token_hash = NULL WHERE lower(creator_email) = ${r.email}`
    await sql`UPDATE website_tool_deletions SET confirmed_at = NOW(), email = '', removed_results = ${removed.length} WHERE id = ${r.id}`
    return NextResponse.redirect(`${SITE}/tools/delete?done=1`, 302)
  } catch (e) {
    console.error('[tools/delete/confirm]', e instanceof Error ? e.message : e)
    return NextResponse.redirect(`${SITE}/tools/delete?done=0`, 302)
  }
}
