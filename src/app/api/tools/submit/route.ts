import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { TOOL_BY_ID } from '@/lib/tools/configs'
import { scoreTool, validateAnswers } from '@/lib/tools/engine'
import { allow, clip, humanOk, ipHash, readUtm, recordEvent, token } from '@/lib/tools/server'

// Takes a finished test and stores it. The score is recomputed here from the answers, never taken from the browser.
// Nothing is required except the answers. A group code ties the result to a group; a name and organisation are stored only when the
// respondent ticked "show my name and organisation to the sender".
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>
    if (!(await humanOk(body, req))) return NextResponse.json({ error: 'Please try again.' }, { status: 400 })
    const ih = ipHash(req)
    if (!(await allow(`submit:${ih}`, 30, 3600))) return NextResponse.json({ error: 'Too many submissions. Please try again later.' }, { status: 429 })

    const tool = typeof body.toolId === 'string' ? TOOL_BY_ID[body.toolId] : undefined
    if (!tool) return NextResponse.json({ error: 'Unknown tool' }, { status: 400 })
    const answers = validateAnswers(tool, body.answers)
    if (!answers) return NextResponse.json({ error: 'Invalid answers' }, { status: 400 })
    const score = scoreTool(tool, answers)
    const utm = readUtm(body.utm)

    let groupId: string | null = null
    let groupCodeValue: string | null = null
    if (typeof body.groupCode === 'string' && body.groupCode) {
      const rows = (await sql`SELECT id, status, tool_ids, response_limit, code FROM website_tool_groups WHERE code = ${body.groupCode}`) as Array<{ id: string; status: string; tool_ids: string[]; response_limit: number; code: string }>
      const g = rows[0]
      if (!g || g.status !== 'active' || !g.tool_ids.includes(tool.id)) return NextResponse.json({ error: 'This group link is not active.' }, { status: 400 })
      const [{ n }] = (await sql`SELECT COUNT(*)::int AS n FROM website_tool_results WHERE group_id = ${g.id}`) as Array<{ n: number }>
      if (n >= g.response_limit) return NextResponse.json({ error: 'This group is full.' }, { status: 400 })
      groupId = g.id
      groupCodeValue = g.code
    }

    const shareName = body.shareName === true && !!groupId
    const respondentName = shareName ? clip(body.respondentName, 120) || null : null
    const respondentOrg = shareName ? clip(body.respondentOrg, 160) || null : null
    const benchmark = body.benchmarkConsent === true
    const key = token()
    await sql`
      INSERT INTO website_tool_results (token, tool_id, answers, area_scores, total, max_score, band, group_id, share_name, respondent_name, respondent_org, benchmark_consent, utm, ip_hash)
      VALUES (${key}, ${tool.id}, ${JSON.stringify(answers)}::jsonb, ${JSON.stringify(score.areas.map((a) => a.score))}::jsonb, ${score.total}, ${score.max}, ${score.band.label}, ${groupId},
              ${shareName}, ${respondentName}, ${respondentOrg}, ${benchmark}, ${JSON.stringify(utm)}::jsonb, ${ih})`
    await recordEvent('tool_completed', tool.id, groupCodeValue, utm)
    return NextResponse.json({ token: key })
  } catch (e) {
    console.error('[tools/submit]', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
