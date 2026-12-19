import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ToolsStyle from '@/components/tools/ToolsStyle'
import { getGroupByDashToken, groupDashboardData, MIN_RESPONSES } from '@/lib/tools/group'
import DashTrack from '@/components/tools/DashTrack'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Group dashboard', robots: { index: false, follow: false }, referrer: 'no-referrer' }

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ tool?: string; new?: string }> }
const shade = (p: number) => ({ background: `rgba(18,112,106,${(0.12 + p * 0.88).toFixed(2)})`, color: p > 0.5 ? '#fff' : '#0E1A2B' })

// The sender's dashboard. Reached only through the long private link (or a fresh one-time link). It shows scores, never raw answers,
// holds back every aggregate until 3 responses exist, and names only the respondents who ticked the box.
export default async function Dashboard({ params, searchParams }: Props) {
  const { token } = await params
  const sp = await searchParams
  const g = await getGroupByDashToken(token)
  if (!g) {
    return (
      <div className="tlx"><ToolsStyle /><Nav /><main className="ln-page"><section className="ln-sec"><div className="ln-wrap" style={{ maxWidth: 640 }}>
        <div className="tl-card"><h1 className="ln-h2" style={{ fontSize: 32 }}>This dashboard link is not valid</h1><p>It may have been replaced by a fresher link. Ask for a new one-time link to your verified email.</p><Link className="ln-btn" href="/d/recover" style={{ alignSelf: 'flex-start' }}>Get a fresh link</Link></div>
      </div></section></main><Footer /></div>
    )
  }
  const d = await groupDashboardData(g, sp.tool)
  const exportHref = `/api/tools/groups/export?d=${encodeURIComponent(token)}&tool=${encodeURIComponent(d.tool.id)}`
  return (
    <div className="tlx">
      <ToolsStyle />
      <Nav />
      <DashTrack code={g.code} />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 40 }}><div className="ln-wrap">
        <p className="ln-small">Sender dashboard · opened from your private link <span className="tl-tag mid">private</span></p>
        <h1 className="ln-h2" style={{ fontSize: 'clamp(30px,4vw,48px)', margin: '8px 0' }}>{g.name}</h1>
        {sp.new && <p className="tl-ok">Your group is confirmed. We have emailed you both links.</p>}
        {g.status === 'review' && <p className="tl-notice">Your group is under a short review because it was created with a personal email address. Respondents can start once it clears, usually within a working day.</p>}
        <p className="ln-small">Respondent link: <span className="tl-code">labelnest.in/t/{g.code}</span> · Share only this one.</p>
        {d.tools.length > 1 && <p style={{ margin: '12px 0' }}>{d.tools.map((t) => <Link key={t.id} href={`/d/${token}?tool=${t.id}`} className="ln-tlink" style={{ marginRight: 16, fontWeight: t.id === d.tool.id ? 700 : 400 }}>{t.title} ({t.count})</Link>)}</p>}
        <h2 className="ln-h3" style={{ margin: '12px 0' }}>{d.tool.title}</h2>
        {d.locked ? (
          <div className="tl-card" style={{ textAlign: 'center', padding: 48 }}>
            <h2 className="ln-h3">{d.count} of {MIN_RESPONSES} responses so far</h2>
            <p style={{ maxWidth: 520, margin: '8px auto' }}>Group results appear once {MIN_RESPONSES} people have responded, so no single person can be identified. Keep sharing the link.</p>
            <div className="tl-bar" style={{ maxWidth: 300, margin: 'auto' }}><i style={{ width: `${(d.count / MIN_RESPONSES) * 100}%` }} /></div>
          </div>
        ) : (
          <>
            <div className="tl-grid">
              <div className="tl-card"><span className="tl-meta">Responses</span><span className="tl-kpi">{d.count}</span></div>
              <div className="tl-card"><span className="tl-meta">Average score</span><span className="tl-kpi">{d.average} <small className="ln-small">/ {d.tool.max}</small></span></div>
              <div className="tl-card"><span className="tl-meta">In the lowest band</span><span className="tl-kpi">{d.distribution[0]?.count ?? 0} <small className="ln-small">of {d.count}</small></span></div>
            </div>
            <div className="tl-split" style={{ marginTop: 24 }}>
              <div>
                <h2 className="ln-h3" style={{ marginBottom: 10 }}>Score distribution</h2>
                <div className="tl-card">{d.distribution.map((b) => <div key={b.label} style={{ margin: '8px 0' }}><div className="tl-row" style={{ justifyContent: 'space-between' }}><b style={{ color: 'var(--text)' }}>{b.label}</b><span>{b.count}</span></div><div className={`tl-bar ${b.tone === 'low' ? 'low' : b.tone === 'mid' ? 'mid' : ''}`}><i style={{ width: `${(b.count / d.count) * 100}%` }} /></div></div>)}</div>
                <h2 className="ln-h3" style={{ margin: '28px 0 10px' }}>Heatmap: area scores by respondent</h2>
                <div className="tl-card tl-scroll">
                  <div className="tl-heat" style={{ gridTemplateColumns: `repeat(${d.areas.length}, minmax(52px,1fr))` }}>
                    {d.areas.map((a) => <div className="h" key={a.name}>{a.name.split(' ')[0]}</div>)}
                    {d.heat.slice(0, 40).flatMap((row, ri) => row.map((s, i) => <div key={`${ri}-${i}`} style={shade(s / d.areas[i].max)}>{s}/{d.areas[i].max}</div>))}
                  </div>
                  <p className="ln-small" style={{ margin: '10px 0 0' }}>Scores only. Rows are shuffled and not linked to names. {d.count > 40 ? `Showing 40 of ${d.count}.` : ''}</p>
                </div>
              </div>
              <div>
                <h2 className="ln-h3" style={{ marginBottom: 10 }}>Most common gaps</h2>
                <div className="tl-card">{d.areas.slice().sort((a, b) => b.gapCount - a.gapCount).slice(0, 3).map((a, i) => <div key={a.name} style={{ margin: '8px 0' }}><b style={{ color: 'var(--text)' }}>{i + 1}. {a.name}</b><div className="ln-small">in the top 3 gaps of {a.gapCount} of {d.count} respondents</div></div>)}</div>
                <h2 className="ln-h3" style={{ margin: '28px 0 10px' }}>Respondents</h2>
                <div className="tl-card tl-scroll">
                  <table><thead><tr><th>Name</th><th>Organisation</th><th>Score</th></tr></thead><tbody>
                    {d.named.map((r, i) => <tr key={i}><td>{r.name}</td><td>{r.org}</td><td>{r.total}</td></tr>)}
                    <tr><td>Anonymous</td><td /><td>{d.anonymous} counted in totals</td></tr>
                  </tbody></table>
                  <p className="ln-small">Only people who ticked the box are named. You never see anyone&rsquo;s raw answers.</p>
                  <a className="ln-btn line" href={exportHref} style={{ alignSelf: 'flex-start' }}>Export CSV</a>
                </div>
              </div>
            </div>
          </>
        )}
        <p className="ln-small" style={{ marginTop: 28 }}>This dashboard link is private. Do not forward it. Lost it? <Link href="/d/recover" className="ln-tlink">Get a fresh one-time link</Link>.</p>
      </div></section></main>
      <Footer />
    </div>
  )
}
