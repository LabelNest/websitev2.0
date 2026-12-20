import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { sql } from '@/lib/db'
import { AUDIENCES, PRODUCT_NAME, TOOL_BY_ID } from '@/lib/tools/configs'
import { resultFromAreaScores } from '@/lib/tools/engine'
import { AssessmentNotice, Shift } from '@/components/tools/Notices'
import ResultActions from '@/components/tools/ResultActions'
import UnlockForm from '@/components/tools/UnlockForm'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Your result', robots: { index: false, follow: false } }

type Props = { params: Promise<{ token: string }> }
const TONE = { low: 'var(--low)', mid: 'var(--mid)', high: 'var(--high)' } as const

export default async function ResultPage({ params }: Props) {
  const { token } = await params
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) notFound()
  const rows = (await sql`SELECT tool_id, area_scores, email, group_id FROM website_tool_results WHERE token = ${token}`) as Array<{ tool_id: string; area_scores: number[]; email: string | null; group_id: string | null }>
  const row = rows[0]
  const t = row ? TOOL_BY_ID[row.tool_id] : undefined
  if (!row || !t) notFound()
  const r = resultFromAreaScores(t, row.area_scores)
  const product = PRODUCT_NAME[t.product]
  const high = r.band.tone === 'high'
  const unlocked = !!row.email
  const weakest = r.gaps[0]
  const pct = (r.total / r.max) * 100
  return (
    <>
      <Nav />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 40 }}><div className="ln-wrap">
        <p className="ln-small"><Link href={`/tools/${t.id}`} className="ln-tlink">{t.title}</Link> / your result</p>
        <div className="tl-card" style={{ marginTop: 14 }}>
          <div className="tl-row" style={{ gap: 28 }}>
            <div className="tl-dial" style={{ background: `conic-gradient(${TONE[r.band.tone]} ${pct}%, #E8E4D8 0)` }}><div><span><b>{r.total}</b><br /><small className="ln-small">of {r.max}</small></span></div></div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <span className={`tl-tag ${r.band.tone}`}>{r.band.label}</span>
              <h1 className="ln-h2" style={{ fontSize: 'clamp(28px,3.6vw,44px)', margin: '10px 0' }}>{r.band.label}. {t.title}</h1>
              <p style={{ margin: 0, fontSize: 18 }}>{r.band.line}</p>
            </div>
          </div>
        </div>
        <div className="tl-split" style={{ marginTop: 28 }}>
          <div>
            {unlocked ? (
              <>
            <h2 className="ln-h3" style={{ marginBottom: 12 }}>Your score by area</h2>
            <div className="tl-card">
              {r.areas.map((a) => (
                <div key={a.name} style={{ margin: '10px 0' }}>
                  <div className="tl-row" style={{ justifyContent: 'space-between' }}><b style={{ color: 'var(--text)' }}>{a.name}</b><span>{a.score} / {a.max}</span></div>
                  <div className={`tl-bar ${a.pct < 0.34 ? 'low' : a.pct < 0.67 ? 'mid' : ''}`}><i style={{ width: `${a.pct * 100}%` }} /></div>
                </div>
              ))}
            </div>
            <h2 className="ln-h3" style={{ margin: '32px 0 12px' }}>Your three biggest gaps</h2>
            <div style={{ display: 'grid', gap: 14 }}>
              {r.gaps.map((g, i) => (
                <div className="tl-card" key={g.name}>
                  <div className="tl-row" style={{ justifyContent: 'space-between' }}><span className="ln-eyebrow" style={{ margin: 0 }}>Gap {i + 1}</span><span className={`tl-tag ${g.pct < 0.34 ? 'low' : 'mid'}`}>{g.score} / {g.max} · {Math.round(g.pct * 100)}%</span></div>
                  <h3>{g.name}</h3><p>{g.fix}</p>
                </div>
              ))}
            </div>
              </>
            ) : (
            <UnlockForm token={token} areaCount={t.areas.length} />
            )}
            {t.assessmentNotice && <AssessmentNotice source={`result:${t.id}`} />}
            <Shift />
          </div>
          <aside style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <ResultActions token={token} toolId={t.id} product={product} productKey={t.product} high={high} weakest={unlocked ? weakest.name : ''} cta={t.cta} inGroup={!!row.group_id} audienceName={AUDIENCES[t.audience].short} />
          </aside>
        </div>
      </div></section></main>
      <Footer />
    </>
  )
}
