import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { allow, cleanEmail, clip, humanOk, ipHash, readUtm, recordEvent, token } from '@/lib/tools/server'
import { emailD0 } from '@/lib/tools/mail'
import { sendMail } from '@/lib/tools/mail'

// "Email me the full report". Asked only after the result is shown. Stores name and email on that result, queues Day 1, Day 2 and Day 5,
// and sends the report now. Benchmark consent can also be changed here, but only ever to what the person ticked.
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>
    if (!(await humanOk(body, req))) return NextResponse.json({ error: 'Please try again.' }, { status: 400 })
    const email = cleanEmail(body.email)
    if (!email) return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 })
    const ih = ipHash(req)
    if (!(await allow(`email-ip:${ih}`, 10, 3600)) || !(await allow(`email-addr:${email}`, 5, 86400))) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    }
    const rows = (await sql`SELECT id, tool_id, area_scores, utm, email FROM website_tool_results WHERE token = ${String(body.token ?? '')}`) as Array<{ id: string; tool_id: string; area_scores: number[]; utm: Record<string, string>; email: string | null }>
    const r = rows[0]
    if (!r) return NextResponse.json({ error: 'Result not found' }, { status: 404 })
    if (r.email) return NextResponse.json({ ok: true, already: true })

    const name = clip(body.name, 120) || null
    const unsub = token(16)
    await sql`UPDATE website_tool_results SET email = ${email}, name = ${name}, benchmark_consent = ${body.benchmarkConsent === true}, unsub_token = ${unsub} WHERE id = ${r.id}`
    const now = Date.now()
    const day = 86400000
    await sql`
      INSERT INTO website_tool_emails (result_id, kind, send_at) VALUES
        (${r.id}, 'd0', ${new Date(now).toISOString()}),
        (${r.id}, 'd1', ${new Date(now + day).toISOString()}),
        (${r.id}, 'd2', ${new Date(now + 2 * day).toISOString()}),
        (${r.id}, 'd5', ${new Date(now + 5 * day).toISOString()})
      ON CONFLICT (result_id, kind) DO NOTHING`
    const m = emailD0({ toolId: r.tool_id, areaScores: r.area_scores, resultToken: String(body.token), unsubToken: unsub, name, utm: readUtm(r.utm) })
    if (await sendMail(email, m.subject, m.html, m.text)) await sql`UPDATE website_tool_emails SET sent_at = NOW(), attempts = attempts + 1 WHERE result_id = ${r.id} AND kind = 'd0'`
    await recordEvent('email_given', r.tool_id, null, readUtm(r.utm))
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[tools/email]', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
