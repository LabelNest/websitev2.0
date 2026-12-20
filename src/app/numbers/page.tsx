import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ToolsStyle from '@/components/tools/ToolsStyle'
import { getStats } from '@/lib/stats'
import { breadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'LabelNest in numbers',
  description: 'What LabelNest products have done so far: real counts from our own platforms, each with how it is counted, and the date.',
  alternates: { canonical: '/numbers' },
}

// Every figure is typed by the team in /admin/stats. Groups, order, notes and the "as of" date come from there too.
export default async function Numbers() {
  const { stats, meta } = await getStats()
  const shown = stats.filter((s) => s.on_page)
  const headline = shown.filter((s) => s.group_name.toLowerCase() === 'headline')
  const order: string[] = []
  for (const s of shown) if (s.group_name.toLowerCase() !== 'headline' && !order.includes(s.group_name)) order.push(s.group_name)
  return (
    <>
      <ToolsStyle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'LabelNest in numbers', path: '/numbers' }])) }} />
      <Nav />
      <main className="ln-page">
        <section className="ln-sec" style={{ paddingBottom: 24 }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow">LabelNest in numbers</p>
            <h1 className="ln-h1" style={{ maxWidth: 820, fontSize: 'clamp(36px,5vw,64px)' }}>What our products have done so far</h1>
            <p className="ln-lead" style={{ maxWidth: 680, marginTop: 16 }}>Real counts from our own platforms. Each number says how we count it.{meta.asOf ? ` As of ${meta.asOf}.` : ''}</p>
            {headline.length > 0 && (
              <div className="nm-head">
                {headline.map((h) => (
                  <div key={h.id}><div className="nm-big">{h.value}</div><div className="nm-lab">{h.label}</div>{h.note && <div className="nm-note">{h.note}</div>}</div>
                ))}
              </div>
            )}
            {order.map((g) => (
              <div key={g} style={{ marginTop: 48 }}>
                <h2 className="ln-h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)', borderBottom: '2px solid var(--text)', paddingBottom: 10 }}>{g}</h2>
                <div className="tl-grid" style={{ marginTop: 18 }}>
                  {shown.filter((s) => s.group_name === g).map((s) => (
                    <div className="tl-card" key={s.id}>
                      <div className="nm-val">{s.value}</div>
                      <h3 style={{ fontSize: 19, fontFamily: 'var(--font-sans),sans-serif', fontWeight: 600 }}>{s.label}</h3>
                      {s.note && <p className="tl-meta">{s.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {shown.length === 0 && <p className="ln-lead" style={{ marginTop: 32 }}>Numbers will appear here shortly.</p>}
            <div className="tl-notice" style={{ marginTop: 56 }}>
              <h2 className="ln-h2" style={{ fontSize: 24 }}>How we count</h2>
              <p style={{ margin: '10px 0 0', maxWidth: 760 }}>{meta.howWeCount}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`.nm-head{margin-top:36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:1px;background:var(--border);border:1px solid var(--border)}
.nm-head>div{background:var(--bg);padding:26px 22px}.nm-big{font-family:var(--font-serif),serif;font-size:clamp(36px,4vw,48px);line-height:1.1;color:var(--text);font-variant-numeric:tabular-nums}
.nm-lab{margin-top:8px;font-weight:600;color:var(--text)}.nm-note{margin-top:4px;font-size:14px;color:var(--text3);line-height:1.45}
.nm-val{font-family:var(--font-serif),serif;font-size:34px;line-height:1.1;color:var(--text);font-variant-numeric:tabular-nums}`}</style>
    </>
  )
}
