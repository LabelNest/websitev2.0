import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { getAdminFromCookies } from '@/lib/auth'

// CSV export for the LabelNest team. Results never include raw answers. Emails are included because the team uses them for the follow-up.
const cell = (v: unknown) => {
  let s = v === null || v === undefined ? '' : v instanceof Date ? v.toISOString() : String(v)
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}
const csv = (head: string[], rows: unknown[][]) => [head.map(cell).join(','), ...rows.map((r) => r.map(cell).join(','))].join('\n')

export async function GET(req: NextRequest) {
  const admin = await getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const kind = req.nextUrl.searchParams.get('kind') ?? 'results'
  let body = ''
  if (kind === 'results') {
    const r = (await sql`SELECT r.created_at, r.tool_id, r.total, r.max_score, r.band, g.code AS group_code, r.utm->>'source' AS utm_source, r.utm->>'medium' AS utm_medium, r.utm->>'campaign' AS utm_campaign, r.name, r.email, r.benchmark_consent FROM website_tool_results r LEFT JOIN website_tool_groups g ON g.id = r.group_id ORDER BY r.created_at DESC LIMIT 20000`) as Array<Record<string, unknown>>
    body = csv(['created_at', 'tool', 'total', 'max', 'band', 'group', 'utm_source', 'utm_medium', 'utm_campaign', 'name', 'email', 'benchmark_consent'], r.map((x) => [x.created_at, x.tool_id, x.total, x.max_score, x.band, x.group_code, x.utm_source, x.utm_medium, x.utm_campaign, x.name, x.email, x.benchmark_consent]))
  } else if (kind === 'groups') {
    const r = (await sql`SELECT g.created_at, g.code, g.name, g.group_type, g.status, g.creator_name, g.creator_role, g.creator_org, g.creator_email, g.creator_site, g.creator_location, g.creator_phone, g.expected_size, g.contact_consent, g.trust_flags, g.verified_at, g.utm->>'source' AS utm_source, (SELECT COUNT(*) FROM website_tool_results x WHERE x.group_id = g.id)::int AS responses FROM website_tool_groups g ORDER BY g.created_at DESC`) as Array<Record<string, unknown>>
    body = csv(['created_at', 'code', 'name', 'type', 'status', 'creator', 'role', 'organisation', 'email', 'website', 'location', 'phone', 'expected_size', 'contact_consent', 'trust_flags', 'verified_at', 'utm_source', 'responses'], r.map((x) => [x.created_at, x.code, x.name, x.group_type, x.status, x.creator_name, x.creator_role, x.creator_org, x.creator_email, x.creator_site, x.creator_location, x.creator_phone, x.expected_size, x.contact_consent, JSON.stringify(x.trust_flags), x.verified_at, x.utm_source, x.responses]))
  } else if (kind === 'waitlist') {
    const r = (await sql`SELECT created_at, email, source, utm->>'source' AS utm_source FROM website_tool_waitlist ORDER BY created_at DESC`) as Array<Record<string, unknown>>
    body = csv(['created_at', 'email', 'joined_from', 'utm_source'], r.map((x) => [x.created_at, x.email, x.source, x.utm_source]))
  } else if (kind === 'benchmarks') {
    const r = (await sql`SELECT tool_id, date_trunc('month', created_at) AS month, COUNT(*)::int AS n, ROUND(AVG(total)::numeric, 1) AS avg_total FROM website_tool_results WHERE benchmark_consent GROUP BY 1, 2 ORDER BY 2 DESC, 1`) as Array<Record<string, unknown>>
    body = csv(['tool', 'month', 'results', 'average_total'], r.map((x) => [x.tool_id, x.month, x.n, x.avg_total]))
  } else return NextResponse.json({ error: 'Unknown kind' }, { status: 400 })
  return new NextResponse(body, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="tools-${kind}.csv"`, 'cache-control': 'no-store' } })
}
