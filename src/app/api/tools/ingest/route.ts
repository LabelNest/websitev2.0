import { NextRequest, NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { sql } from '@/lib/db'
import { externalBand, validateIngest } from '@/lib/tools/external'
import { allow, readUtm, recordEvent, sha256, token } from '@/lib/tools/server'

// Server to server only. NestLens (the Ascent Investor Readiness Score) calls this with the finished, already-scored result of someone
// who took the test from a group link. The shared key is NESTLENS_GROUPS_KEY (same value in NestLens and here). Without the key set,
// this route does nothing (503). The band is worked out here from the overall score, never taken from the caller.
const keyOk = (given: string | null): boolean => {
  const want = process.env.NESTLENS_GROUPS_KEY
  if (!want || !given) return false
  return timingSafeEqual(Buffer.from(sha256(given)), Buffer.from(sha256(want)))
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.NESTLENS_GROUPS_KEY) return NextResponse.json({ error: 'Not enabled.' }, { status: 503 })
    if (!keyOk(req.headers.get('x-api-key'))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const input = validateIngest(await req.json())
    if (!input) return NextResponse.json({ error: 'Invalid result' }, { status: 400 })

    const rows = (await sql`SELECT id, status, tool_ids, response_limit, code FROM website_tool_groups WHERE code = ${input.groupCode}`) as Array<{ id: string; status: string; tool_ids: string[]; response_limit: number; code: string }>
    const g = rows[0]
    if (!g || g.status !== 'active' || !g.tool_ids.includes(input.toolId)) return NextResponse.json({ error: 'This group link is not active.' }, { status: 400 })
    if (!(await allow(`ingest:${g.id}`, 600, 3600))) return NextResponse.json({ error: 'Too many results for this group. Please try later.' }, { status: 429 })
    const [{ n }] = (await sql`SELECT COUNT(*)::int AS n FROM website_tool_results WHERE group_id = ${g.id}`) as Array<{ n: number }>
    if (n >= g.response_limit) return NextResponse.json({ error: 'This group is full.' }, { status: 400 })

    const named = input.shareName && (input.respondentName !== '' || input.respondentOrg !== '')
    const utm = readUtm({ source: 'ascent', medium: 'group-link' })
    await sql`
      INSERT INTO website_tool_results (token, tool_id, answers, area_scores, total, max_score, band, group_id, share_name, respondent_name, respondent_org, benchmark_consent, utm, ip_hash)
      VALUES (${token()}, ${input.toolId}, ${JSON.stringify(input.options)}::jsonb, ${JSON.stringify(input.areaScores)}::jsonb, ${input.overall}, 100, ${externalBand(input.overall)}, ${g.id},
              ${named}, ${named ? input.respondentName || null : null}, ${named ? input.respondentOrg || null : null}, ${input.benchmarkConsent}, ${JSON.stringify(utm)}::jsonb, null)`
    await recordEvent('tool_completed', input.toolId, g.code, utm)
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[tools/ingest]', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
