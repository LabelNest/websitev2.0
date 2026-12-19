import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { timingSafeEqual } from 'node:crypto'
import { emailD0, emailD1, emailD2, emailD5, emailMilestone, sendMail } from '@/lib/tools/mail'
import { readUtm, SITE, sha256, token } from '@/lib/tools/server'

// Run every 30 minutes by .github/workflows/tools-emails.yml. Sends the follow-up emails that are due, only to people who gave an email and have not
// unsubscribed, and the group milestone emails at 3, 10 and 25 responses. The key is a shared secret (TOOLS_CRON_KEY).
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))

export async function POST(req: NextRequest) {
  const key = process.env.TOOLS_CRON_KEY ?? ''
  const got = req.headers.get('x-cron-key') ?? ''
  if (!key || !same(key, got)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  let sent = 0, skipped = 0, milestones = 0
  const due = (await sql`
    SELECT e.id, e.kind, e.result_id, r.tool_id, r.area_scores, r.token, r.unsub_token, r.name, r.email, r.utm, r.unsubscribed_at
    FROM website_tool_emails e JOIN website_tool_results r ON r.id = e.result_id
    WHERE e.sent_at IS NULL AND e.send_at <= NOW() AND e.attempts < 4 ORDER BY e.send_at LIMIT 100`) as Array<{ id: string; kind: string; tool_id: string; area_scores: number[]; token: string; unsub_token: string | null; name: string | null; email: string | null; utm: Record<string, string>; unsubscribed_at: string | null }>
  for (const d of due) {
    if (!d.email || d.unsubscribed_at) { await sql`UPDATE website_tool_emails SET sent_at = NOW() WHERE id = ${d.id}`; skipped++; continue }
    const data = { toolId: d.tool_id, areaScores: d.area_scores, resultToken: d.token, unsubToken: d.unsub_token ?? '', name: d.name, utm: readUtm(d.utm) }
    const m = d.kind === 'd0' ? emailD0(data) : d.kind === 'd1' ? emailD1(data) : d.kind === 'd2' ? emailD2(data) : emailD5(data)
    const ok = await sendMail(d.email, m.subject, m.html, m.text)
    if (ok) { await sql`UPDATE website_tool_emails SET sent_at = NOW(), attempts = attempts + 1 WHERE id = ${d.id}`; sent++ }
    else await sql`UPDATE website_tool_emails SET attempts = attempts + 1 WHERE id = ${d.id}`
  }
  // Group milestones. The dashboard link is private and only its hash is stored, so each milestone email carries a fresh one-time dashboard link.
  const groups = (await sql`
    SELECT g.id, g.name, g.creator_name, g.creator_email, g.milestones_sent, COUNT(r.id)::int AS n
    FROM website_tool_groups g LEFT JOIN website_tool_results r ON r.group_id = g.id
    WHERE g.status IN ('active','review') GROUP BY g.id HAVING COUNT(r.id) >= 3`) as Array<{ id: string; name: string; creator_name: string; creator_email: string; milestones_sent: number[]; n: number }>
  for (const g of groups) {
    const next = [3, 10, 25].filter((m) => g.n >= m && !g.milestones_sent.includes(m)).pop()
    if (!next) continue
    const dash = token(32)
    await sql`UPDATE website_tool_groups SET dash_token_hash = ${sha256(dash)}, milestones_sent = ${[...g.milestones_sent, ...[3, 10, 25].filter((m) => g.n >= m && !g.milestones_sent.includes(m))]} WHERE id = ${g.id}`
    const m = emailMilestone(g.creator_name, g.name, next, `${SITE}/d/${dash}`)
    if (await sendMail(g.creator_email, m.subject, m.html, m.text)) milestones++
  }
  return NextResponse.json({ sent, skipped, milestones })
}
