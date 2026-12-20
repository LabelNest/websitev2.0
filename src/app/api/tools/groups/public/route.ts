import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { allow, ipHash } from '@/lib/tools/server'

// Read-only. The Ascent tool page asks "who is this group from?" so it can say "You are answering for <group>". Returns only what the
// respondent page already shows (group name, sender name, role and organisation). No email, no counts, no results.
const ORIGIN = 'https://ascent.labelnest.in'
const headers = { 'access-control-allow-origin': ORIGIN, vary: 'origin', 'cache-control': 'no-store' }

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code') ?? ''
  if (!/^[a-z0-9-]{4,60}$/.test(code)) return NextResponse.json({ ok: false }, { status: 404, headers })
  if (!(await allow(`grp-public:${ipHash(req)}`, 120, 3600))) return NextResponse.json({ ok: false }, { status: 429, headers })
  const rows = (await sql`SELECT name, creator_name, creator_role, creator_org, status, tool_ids FROM website_tool_groups WHERE code = ${code}`) as Array<{ name: string; creator_name: string; creator_role: string; creator_org: string; status: string; tool_ids: string[] }>
  const g = rows[0]
  if (!g || g.status !== 'active' || !g.tool_ids.includes('investor-readiness-score')) return NextResponse.json({ ok: false }, { status: 404, headers })
  return NextResponse.json({ ok: true, groupName: g.name, sender: { name: g.creator_name, role: g.creator_role, org: g.creator_org } }, { headers })
}
