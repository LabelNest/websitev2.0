import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { getAdminFromCookies } from '@/lib/auth'
import { TOOLS, TOOL_BY_ID } from '@/lib/tools/configs'
import { EXTERNAL_TOOLS } from '@/lib/tools/external'
import ToolsStyle from '@/components/tools/ToolsStyle'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Free tools admin', robots: { index: false, follow: false } }

interface AdminGroup { id: string; created_at: string; code: string; name: string; group_type: string; status: string; creator_name: string; creator_role: string; creator_org: string; creator_email: string; creator_site: string; creator_location: string; expected_size: string; contact_consent: boolean; trust_flags: { personalMail?: boolean; domainMatchesSite?: boolean; repeatCreator?: boolean } | null; verified_at: string | null; utm_source: string | null; responses: number }
type SP = { tab?: string; tool?: string; band?: string; group?: string; source?: string }
type Props = { searchParams: Promise<SP> }
const TABS = [['results', 'Results'], ['emails', 'People and emails'], ['groups', 'Groups'], ['waitlist', 'Orbit v2.0 waitlist'], ['benchmarks', 'Benchmarks'], ['events', 'Events'], ['deletions', 'Deletions'], ['tables', 'Data tables']] as const
const when = (d: unknown) => (d ? new Date(String(d)).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) : '')
const title = (id: string) => TOOL_BY_ID[id]?.title ?? EXTERNAL_TOOLS[id]?.title ?? id

// LabelNest team view of the free tools: who took what, who gave an email, who created groups (and whether their email can be trusted),
// the Orbit v2.0 waitlist, and consented benchmarks. Behind the website admin sign-in (middleware) and checked again here.
export default async function AdminTools({ searchParams }: Props) {
  const admin = await getAdminFromCookies()
  if (!admin) redirect('/admin/login')
  const sp = await searchParams
  const tab = TABS.some((t) => t[0] === sp.tab) ? sp.tab! : 'results'
  const tool = sp.tool ?? '', band = sp.band ?? '', group = sp.group ?? '', source = sp.source ?? ''

  const counts = (await sql`SELECT (SELECT COUNT(*)::int FROM website_tool_results) AS results, (SELECT COUNT(*)::int FROM website_tool_results WHERE email IS NOT NULL) AS emails, (SELECT COUNT(*)::int FROM website_tool_groups WHERE status = 'review') AS review, (SELECT COUNT(*)::int FROM website_tool_waitlist) AS waitlist`) as Array<{ results: number; emails: number; review: number; waitlist: number }>
  const c = counts[0]

  let body: React.ReactNode = null
  if (tab === 'tables') {
    const cols = (await sql`SELECT table_name, column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' AND table_name LIKE 'website_tool_%' ORDER BY table_name, ordinal_position`) as Array<{ table_name: string; column_name: string; data_type: string }>
    const notes: Record<string, string> = {
      website_tool_results: 'One row per completed test. Anonymous unless the person gave a name and email in the email box. answers is the raw Yes/Partly/No (2/1/0) per area and question; area_scores is the score per area.',
      website_tool_events: 'Anonymous usage events: tool_started, tool_completed, result_viewed, email_given, cta_clicked, group_created, group_link_opened, group_dashboard_viewed, waitlist_joined.',
      website_tool_groups: 'One row per group link: creator identity, trust flags, status, hashed dashboard token.',
      website_tool_emails: 'The follow-up queue (d0, d1, d2, d5 and group milestones) with send time and sent time.',
      website_tool_waitlist: 'Orbit v2.0 early-access waitlist.',
      website_tool_deletions: 'Deletion requests (the email is cleared once confirmed).',
      website_tool_rate: 'Rate limiter counters. No personal data.',
    }
    const names = [...new Set(cols.map((c) => c.table_name))]
    body = (
      <>
        <p>Where the free tools data is saved: the Neon database, tables below (field names read live from the database).</p>
        {names.map((n) => (
          <div key={n} style={{ marginTop: 18 }}>
            <b style={{ color: 'var(--text)' }}><code>{n}</code></b>
            <p className="ln-small" style={{ margin: '4px 0 8px' }}>{notes[n] ?? ''}</p>
            <div className="tl-scroll"><table><thead><tr><th>Field</th><th>Type</th></tr></thead><tbody>{cols.filter((c) => c.table_name === n).map((c) => <tr key={c.column_name}><td><code>{c.column_name}</code></td><td>{c.data_type}</td></tr>)}</tbody></table></div>
          </div>
        ))}
      </>
    )
  } else if (tab === 'results') {
    const rows = (await sql`
      SELECT r.created_at, r.tool_id, r.total, r.max_score, r.band, r.name, r.email, r.benchmark_consent, g.code AS group_code, r.utm->>'source' AS utm_source, r.utm->>'campaign' AS utm_campaign
      FROM website_tool_results r LEFT JOIN website_tool_groups g ON g.id = r.group_id
      WHERE (${tool} = '' OR r.tool_id = ${tool}) AND (${band} = '' OR r.band = ${band}) AND (${group} = '' OR g.code = ${group}) AND (${source} = '' OR r.utm->>'source' = ${source})
      ORDER BY r.created_at DESC LIMIT 300`) as Array<Record<string, string | number | boolean | null>>
    body = (
      <>
        <form method="get" className="tl-row" style={{ marginBottom: 14 }}>
          <input type="hidden" name="tab" value="results" />
          <select name="tool" defaultValue={tool} style={{ maxWidth: 260 }}><option value="">All tools</option>{TOOLS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</select>
          <input name="band" placeholder="Band" defaultValue={band} style={{ maxWidth: 160 }} />
          <input name="group" placeholder="Group code" defaultValue={group} style={{ maxWidth: 200 }} />
          <input name="source" placeholder="UTM source" defaultValue={source} style={{ maxWidth: 160 }} />
          <button className="ln-btn" type="submit">Filter</button>
          <a className="ln-btn line" href="/api/admin/tools/export?kind=results">Export CSV</a>
        </form>
        <div className="tl-scroll"><table><thead><tr><th>When</th><th>Tool</th><th>Score</th><th>Band</th><th>Name</th><th>Email</th><th>Group</th><th>UTM</th><th>Bench.</th></tr></thead><tbody>
          {rows.map((r, i) => <tr key={i}><td>{when(r.created_at)}</td><td>{title(String(r.tool_id))}</td><td>{r.total}/{r.max_score}</td><td>{r.band}</td><td>{r.name ?? ''}</td><td>{r.email ?? ''}</td><td>{r.group_code ?? ''}</td><td>{[r.utm_source, r.utm_campaign].filter(Boolean).join(' / ')}</td><td>{r.benchmark_consent ? 'yes' : ''}</td></tr>)}
        </tbody></table></div>
        <p className="ln-small">Latest 300 shown. Raw answers are stored but never shown here or to group senders.</p>
      </>
    )
  } else if (tab === 'emails') {
    const rows = (await sql`
      SELECT r.created_at, r.tool_id, r.total, r.max_score, r.band, r.name, r.email, r.unsubscribed_at,
        (SELECT string_agg(e.kind || CASE WHEN e.sent_at IS NULL THEN ' (pending)' ELSE ' (sent)' END, ', ' ORDER BY e.send_at) FROM website_tool_emails e WHERE e.result_id = r.id) AS sequence
      FROM website_tool_results r WHERE r.email IS NOT NULL ORDER BY r.created_at DESC LIMIT 300`) as Array<Record<string, string | number | null>>
    body = (
      <>
        <p>Everyone who asked for the report by email, and where each one is in the follow-up sequence (result, Day 1, Day 2, Day 5).</p>
        <div className="tl-scroll"><table><thead><tr><th>When</th><th>Name</th><th>Email</th><th>Tool</th><th>Score</th><th>Band</th><th>Sequence</th><th>Status</th></tr></thead><tbody>
          {rows.map((r, i) => <tr key={i}><td>{when(r.created_at)}</td><td>{r.name ?? ''}</td><td>{r.email}</td><td>{title(String(r.tool_id))}</td><td>{r.total}/{r.max_score}</td><td>{r.band}</td><td>{r.sequence}</td><td>{r.unsubscribed_at ? 'Unsubscribed' : 'Active'}</td></tr>)}
        </tbody></table></div>
        <p style={{ marginTop: 12 }}><a className="ln-btn line" href="/api/admin/tools/export?kind=results">Export results with emails (CSV)</a></p>
      </>
    )
  } else if (tab === 'groups') {
    const rows = (await sql`
      SELECT g.id, g.created_at, g.code, g.name, g.group_type, g.status, g.creator_name, g.creator_role, g.creator_org, g.creator_email, g.creator_site, g.creator_location, g.expected_size, g.contact_consent, g.trust_flags, g.verified_at, g.utm->>'source' AS utm_source,
        (SELECT COUNT(*)::int FROM website_tool_results x WHERE x.group_id = g.id) AS responses
      FROM website_tool_groups g ORDER BY (g.status = 'review') DESC, g.created_at DESC LIMIT 300`) as AdminGroup[]
    body = (
      <>
        <p>Who is creating groups. The email check shows whether the address was confirmed, whether it is a personal address, and whether its domain matches the website they gave.</p>
        <div className="tl-scroll"><table><thead><tr><th>Created</th><th>Group</th><th>Creator</th><th>Organisation</th><th>Email check</th><th>Status</th><th>Resp.</th><th>Consent to contact</th><th /></tr></thead><tbody>
          {rows.map((r) => {
            const f = r.trust_flags ?? {}
            return (
              <tr key={String(r.id)}>
                <td>{when(r.created_at)}</td>
                <td><b>{r.name}</b><br /><span className="tl-code">{r.code}</span><br />{r.group_type} · {r.expected_size}</td>
                <td>{r.creator_name}<br />{r.creator_role}<br />{r.creator_email}</td>
                <td>{r.creator_org}<br />{r.creator_location}<br />{r.creator_site}</td>
                <td>{r.verified_at ? <span className="tl-tag high">verified</span> : <span className="tl-tag mid">not confirmed</span>} {f.personalMail ? <span className="tl-tag mid">personal mail</span> : <span className="tl-tag">work mail</span>} {f.domainMatchesSite ? <span className="tl-tag high">domain matches site</span> : null} {f.repeatCreator ? <span className="tl-tag ex">repeat creator</span> : null}</td>
                <td>{r.status}</td>
                <td>{r.responses}</td>
                <td>{r.contact_consent ? 'yes' : 'no'}</td>
                <td>
                  {r.status === 'review' && <form method="post" action="/api/admin/tools/groups"><input type="hidden" name="id" value={String(r.id)} /><input type="hidden" name="action" value="approve" /><button className="ln-btn" type="submit">Approve</button></form>}
                  {(r.status === 'active' || r.status === 'review') && <form method="post" action="/api/admin/tools/groups" style={{ marginTop: 6 }}><input type="hidden" name="id" value={String(r.id)} /><input type="hidden" name="action" value="close" /><button className="ln-btn line" type="submit">Close</button></form>}
                </td>
              </tr>
            )
          })}
        </tbody></table></div>
        <p style={{ marginTop: 12 }}><a className="ln-btn line" href="/api/admin/tools/export?kind=groups">Export groups (CSV)</a></p>
      </>
    )
  } else if (tab === 'waitlist') {
    const rows = (await sql`SELECT created_at, email, source, utm->>'source' AS utm_source FROM website_tool_waitlist ORDER BY created_at DESC LIMIT 500`) as Array<Record<string, string | null>>
    body = (
      <>
        <p>People who asked for early access to Orbit v2.0 (grants, infrastructure and governance records). All of them ticked the consent box.</p>
        <div className="tl-scroll"><table><thead><tr><th>When</th><th>Email</th><th>Joined from</th><th>UTM source</th></tr></thead><tbody>{rows.map((r, i) => <tr key={i}><td>{when(r.created_at)}</td><td>{r.email}</td><td>{r.source}</td><td>{r.utm_source ?? ''}</td></tr>)}</tbody></table></div>
        <p style={{ marginTop: 12 }}><a className="ln-btn line" href="/api/admin/tools/export?kind=waitlist">Export waitlist (CSV)</a></p>
      </>
    )
  } else if (tab === 'benchmarks') {
    const rows = (await sql`SELECT tool_id, date_trunc('month', created_at) AS month, COUNT(*)::int AS n, ROUND(AVG(total)::numeric, 1) AS avg_total FROM website_tool_results WHERE benchmark_consent GROUP BY 1, 2 ORDER BY 2 DESC, 1`) as Array<Record<string, string | number>>
    const areas = (await sql`SELECT tool_id, area_scores FROM website_tool_results WHERE benchmark_consent`) as Array<{ tool_id: string; area_scores: number[] }>
    const byTool = new Map<string, { n: number; sums: number[] }>()
    for (const a of areas) { const e = byTool.get(a.tool_id) ?? { n: 0, sums: [] }; e.n++; a.area_scores.forEach((s, i) => { e.sums[i] = (e.sums[i] ?? 0) + s }); byTool.set(a.tool_id, e) }
    body = (
      <>
        <p>Results where the person ticked the benchmark box, in aggregate only. Nothing here identifies anyone.</p>
        <div className="tl-scroll"><table><thead><tr><th>Tool</th><th>Month</th><th>Results</th><th>Average total</th></tr></thead><tbody>{rows.map((r, i) => <tr key={i}><td>{title(String(r.tool_id))}</td><td>{new Date(String(r.month)).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</td><td>{r.n}</td><td>{r.avg_total}</td></tr>)}</tbody></table></div>
        {[...byTool.entries()].map(([id, e]) => <div key={id} style={{ marginTop: 18 }}><b style={{ color: 'var(--text)' }}>{title(id)}: average by area ({e.n} results)</b><div className="tl-scroll"><table><tbody><tr>{TOOL_BY_ID[id]?.areas.map((a, i) => <td key={a.name}>{a.name}<br /><b>{(e.sums[i] / e.n).toFixed(1)}</b> / {a.questions.length * 2}</td>)}</tr></tbody></table></div></div>)}
        <p style={{ marginTop: 12 }}><a className="ln-btn line" href="/api/admin/tools/export?kind=benchmarks">Export benchmarks (CSV)</a></p>
      </>
    )
  } else if (tab === 'events') {
    const rows = (await sql`SELECT event, COUNT(*)::int AS n, COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '7 days')::int AS week FROM website_tool_events GROUP BY event ORDER BY n DESC`) as Array<{ event: string; n: number; week: number }>
    body = <><p>Events recorded by the tools. Trial starts are measured in the product apps, from the UTM data that the Start buttons pass on.</p><table><thead><tr><th>Event</th><th>All time</th><th>Last 7 days</th></tr></thead><tbody>{rows.map((r) => <tr key={r.event}><td>{r.event}</td><td>{r.n}</td><td>{r.week}</td></tr>)}</tbody></table></>
  } else {
    const rows = (await sql`SELECT created_at, confirmed_at, removed_results FROM website_tool_deletions ORDER BY created_at DESC LIMIT 200`) as Array<Record<string, string | number | null>>
    body = <><p>Deletion requests. The email itself is cleared once a request is confirmed.</p><table><thead><tr><th>Requested</th><th>Confirmed</th><th>Results removed</th></tr></thead><tbody>{rows.map((r, i) => <tr key={i}><td>{when(r.created_at)}</td><td>{r.confirmed_at ? when(r.confirmed_at) : 'waiting for the person to confirm'}</td><td>{r.removed_results ?? ''}</td></tr>)}</tbody></table></>
  }

  return (
    <div className="tlx" style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 20px 64px', color: 'var(--text2)' }}>
      <ToolsStyle />
      <p className="ln-small"><Link href="/admin" className="ln-tlink">Admin</Link> / free tools</p>
      <h1 className="ln-h2" style={{ fontSize: 36, margin: '8px 0 16px' }}>Free tools</h1>
      <div className="tl-grid" style={{ marginBottom: 18 }}>
        <div className="tl-card"><span className="tl-meta">Results</span><span className="tl-kpi">{c.results}</span></div>
        <div className="tl-card"><span className="tl-meta">Gave an email</span><span className="tl-kpi">{c.emails}</span></div>
        <div className="tl-card"><span className="tl-meta">Groups waiting for review</span><span className="tl-kpi">{c.review}</span></div>
        <div className="tl-card"><span className="tl-meta">On the Orbit v2.0 waitlist</span><span className="tl-kpi">{c.waitlist}</span></div>
      </div>
      <nav className="tl-row" style={{ gap: 8, margin: '10px 0 18px' }}>{TABS.map(([k, l]) => <Link key={k} href={`/admin/tools?tab=${k}`} className={`ln-btn ${tab === k ? '' : 'line'}`} style={{ minHeight: 38, padding: '0 16px' }}>{l}</Link>)}</nav>
      <div className="tl-card">{body}</div>
    </div>
  )
}
