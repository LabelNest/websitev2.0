import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { AUDIENCES, AUDIENCE_IDS, CALCULATOR, EDGE, toolsForAudience } from '@/lib/tools/configs'
import { questionCount } from '@/lib/tools/engine'
import { breadcrumbSchema } from '@/lib/seo'
import { Shift } from '@/components/tools/Notices'
import { founderToolCards } from '@/lib/tools/existing'
import HubChips from '@/components/tools/HubChips'
import Surveys from '@/components/tools/Surveys'

const WHO = AUDIENCE_IDS.map((a) => ({ id: a, label: AUDIENCES[a].short === 'Incubators' ? 'Incubator' : AUDIENCES[a].short === 'Funds' ? 'Fund manager' : AUDIENCES[a].short === 'State & network bodies' ? 'State or network body' : 'Founder' }))
const GOALS = [
  { id: 'score', label: 'Score my operations' },
  { id: 'assess', label: 'Get ready for an assessment' },
  { id: 'report', label: 'Check portfolio reporting' },
  { id: 'raise', label: 'Get investor-ready' },
  { id: 'cost', label: 'Count what spreadsheets cost' },
]
// Which goals a tool answers. Used only by the selector chips.
const GOAL_OF: Record<string, string> = { 'incubator-operations-score': 'score', 'fund-operations-score': 'score', 'state-ecosystem-scorecard': 'score', 'assessment-readiness-check': 'assess', 'portfolio-reporting-check-fund': 'report', 'portfolio-reporting-check-company': 'report raise', 'fundability-score': 'raise score', 'fund-dpdp-readiness': 'assess', 'spreadsheet-cost-calculator': 'cost' }

const FUND_EXTRAS = [
  { href: '/tools/sebi-compliance-dates', title: 'SEBI AIF compliance dates', hook: 'Which filings fall due for your fund next?' },
  { href: '/tools/fund-calculators', title: 'Fund calculators', hook: 'TVPI, carry waterfall, capital call share and cyber resilience tier.' },
]

export const metadata: Metadata = {
  title: 'Free tools for incubators, funds and founders',
  description: 'Free five-minute tests for incubators, funds, state and network bodies and founders. Get a score, your three biggest gaps and a fix for each.',
  alternates: { canonical: '/tools' },
}

const SCHEMA = [
  breadcrumbSchema([{ name: 'Free tools', path: '/tools' }]),
  { '@context': 'https://schema.org', '@type': 'ItemList', name: 'LabelNest free tools', itemListElement: AUDIENCE_IDS.flatMap((a) => toolsForAudience(a)).map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.title, url: `https://labelnest.in/tools/${t.id}` })) },
]

export default function ToolsHub() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Nav />
      <main className="ln-page">
        <section className="ln-night ln-sec" style={{ padding: '80px 0' }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow">Free tools · 5 minutes each · no sign-up</p>
            <h1 className="ln-h1" style={{ maxWidth: 900 }}>Find out where your operations leak, before someone else does.</h1>
            <p className="ln-lead" style={{ maxWidth: 680, marginTop: 20 }}>Free tests for incubators, funds, state and network bodies and founders. Get a real score, your three biggest gaps and a fix for each. You see your score straight away. The full report needs just your email.</p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }}>
              <Link href="/tools/incubator-operations-score" className="ln-btn light">Start with the incubator score</Link>
              <Link href="/tools/groups/new" className="ln-btn lightline">Send a test to a group</Link>
            </div>
          </div>
        </section>
        <section className="ln-sec" style={{ paddingTop: 56 }}>
          <div className="ln-wrap">
            <HubChips who={WHO} goals={GOALS} rootId="tools-hub" />
            <div className="tl-grid" style={{ marginTop: 28 }}>
              <div className="tl-card"><h3>1. Take a test</h3><p>Answer Yes, Partly or No. Five minutes, on any phone.</p></div>
              <div className="tl-card"><h3>2. See your gaps</h3><p>Your score, a breakdown by area, and your three biggest gaps with one fix each.</p></div>
              <div className="tl-card"><h3>3. Send it to others</h3><p>Create a group link and see how your centres, startups or portfolio score together.</p></div>
            </div>
            <div id="tools-hub">
            {AUDIENCE_IDS.map((a) => (
              <div key={a} data-block={a} style={{ marginTop: 56 }}>
                <h2 className="ln-h2" style={{ fontSize: 'clamp(28px,3.4vw,42px)' }}><Link href={`/tools/${a}`} style={{ color: 'inherit' }}>{AUDIENCES[a].name}</Link></h2>
                <p className="ln-lead" style={{ margin: '8px 0 0' }}>{AUDIENCES[a].line}</p>
                <div className="tl-edge"><b>{EDGE[a].head}</b>{EDGE[a].body}</div>
                <div className="tl-grid">
                  {toolsForAudience(a).map((t) => (
                    <div className="tl-card" key={t.id} data-card data-goals={GOAL_OF[t.id] ?? ''}>
                      <span className="tl-tag">{AUDIENCES[t.audience].short}</span>
                      <h3>{t.title}</h3><p>{t.hook}</p>
                      <p className="tl-meta">{questionCount(t)} questions · 5 minutes · leads to {t.product === 'orbit' ? 'Orbit' : t.product === 'command' ? 'Command' : 'Ascent'}</p>
                      <Link href={`/tools/${t.id}`} className="ln-btn" style={{ alignSelf: 'flex-start' }}>Take the test</Link>
                    </div>
                  ))}
                  {a === 'incubators' && (
                    <div className="tl-card" data-card data-goals="cost"><span className="tl-tag">{AUDIENCES[a].short}</span><h3>{CALCULATOR.title}</h3><p>{CALCULATOR.hook}</p><p className="tl-meta">6 inputs · 1 minute · leads to Orbit</p><Link href={`/tools/${CALCULATOR.id}`} className="ln-btn" style={{ alignSelf: 'flex-start' }}>Calculate</Link></div>
                  )}
                  {a === 'funds' && FUND_EXTRAS.map((x) => (
                    <div className="tl-card" key={x.href} data-card data-goals=""><span className="tl-tag">{AUDIENCES[a].short}</span><h3>{x.title}</h3><p>{x.hook}</p><Link href={x.href} className="ln-btn" style={{ alignSelf: 'flex-start' }}>Open</Link></div>
                  ))}
                  {founderToolCards(a).map((c) => (
                    <div className="tl-card" key={c.href} data-card data-goals={a === 'founders' ? 'raise' : ''}><span className="tl-tag ex">Existing tool</span><h3>{c.title}</h3><p className="tl-meta">{c.note}</p><a href={c.href} className="ln-btn line" style={{ alignSelf: 'flex-start' }}>Open</a></div>
                  ))}
                </div>
              </div>
            ))}
            </div>
            <Surveys />
            <Shift />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
