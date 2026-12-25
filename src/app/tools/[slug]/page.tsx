import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { AUDIENCES, AUDIENCE_FAQ, AUDIENCE_IDS, CALCULATOR, TOOL_BY_ID, toolsForAudience } from '@/lib/tools/configs'
import { questionCount } from '@/lib/tools/engine'
import { breadcrumbSchema } from '@/lib/seo'
import { AssessmentNotice, Edge, Shift } from '@/components/tools/Notices'
import Calculator from '@/components/tools/Calculator'
import StartButton from '@/components/tools/StartButton'
import Surveys from '@/components/tools/Surveys'
import { founderToolCards } from '@/lib/tools/existing'
import type { AudienceId } from '@/lib/tools/types'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return [...AUDIENCE_IDS, CALCULATOR.id, ...Object.keys(TOOL_BY_ID)].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const path = `/tools/${slug}`
  if (slug === CALCULATOR.id) return { title: CALCULATOR.metaTitle, description: CALCULATOR.metaDescription, alternates: { canonical: path } }
  const t = TOOL_BY_ID[slug]
  if (t) return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: path }, openGraph: { title: t.metaTitle, description: t.metaDescription, url: path } }
  const a = AUDIENCES[slug as AudienceId]
  if (a) return { title: a.metaTitle, description: a.metaDescription, alternates: { canonical: path } }
  return { title: 'Free tools' }
}

const ld = (o: unknown) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />

function ToolShell({ id, title, hook, measures, audience, product, faq, count, cta, children, notice }: {
  id: string; title: string; hook: string; measures: string; audience: AudienceId; product: string; count: string
  faq: Array<{ q: string; a: string }>; cta: { primary: string }; children: React.ReactNode; notice?: boolean
}) {
  const a = AUDIENCES[audience]
  const schema = [
    breadcrumbSchema([{ name: 'Free tools', path: '/tools' }, { name: a.short, path: `/tools/${audience}` }, { name: title, path: `/tools/${id}` }]),
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: title, description: measures, url: `https://labelnest.in/tools/${id}`, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@type': 'Organization', name: 'LabelNest', url: 'https://labelnest.in' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ]
  return (
    <>
      {schema.map((s, i) => <span key={i}>{ld(s)}</span>)}
      <Nav />
      <main className="ln-page">
        <section className="ln-sec" style={{ paddingTop: 48 }}>
          <div className="ln-wrap">
            <p className="ln-small" style={{ marginBottom: 14 }}><Link href="/tools" className="ln-tlink">Free tools</Link> / <Link href={`/tools/${audience}`} className="ln-tlink">{a.name}</Link> / {title}</p>
            <div className="tl-split">
              <div>
                <span className="tl-tag">{count} · 5 minutes · free</span>
                <h1 className="ln-h1" style={{ fontSize: 'clamp(36px,5vw,60px)', margin: '14px 0' }}>{title}</h1>
                <p className="ln-lead" style={{ marginBottom: 10 }}>{hook}</p>
                <p style={{ maxWidth: 640 }}>{measures}</p>
                <Edge audience={audience} />
                {children}
                {audience === 'funds' && <Surveys />}
                {notice && <AssessmentNotice source={`tool:${id}`} />}
                <div className="tl-faq" style={{ marginTop: 32 }}>
                  <h2 className="ln-h3" style={{ marginBottom: 8 }}>Questions people ask</h2>
                  {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
                </div>
              </div>
              <aside>
                <div className="tl-card"><h3>Send this to a group</h3><p>Ask many people to take it and see the combined picture.</p><Link href={`/tools/groups/new?tool=${id}`} className="ln-btn line" style={{ alignSelf: 'flex-start' }}>Create a group link</Link></div>
                <div className="tl-card" style={{ marginTop: 14 }}><h3>Share the tool</h3><p className="ln-small">Shares the test, never your score.</p><span className="tl-code">labelnest.in/tools/{id}</span></div>
                <p className="ln-small" style={{ marginTop: 14 }}>Your answers stay private. <Link href="/tools/privacy" className="ln-tlink">Privacy note</Link></p>
              </aside>
            </div>
            <Shift />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default async function ToolsSlugPage({ params }: Props) {
  const { slug } = await params
  if (slug === CALCULATOR.id) {
    return (
      <ToolShell id={CALCULATOR.id} title={CALCULATOR.title} hook={CALCULATOR.hook} measures={CALCULATOR.measures} audience={CALCULATOR.audience} product="orbit" count="6 inputs" faq={CALCULATOR.faq} cta={CALCULATOR.cta}>
        <Calculator />
      </ToolShell>
    )
  }
  const t = TOOL_BY_ID[slug]
  if (t) {
    return (
      <ToolShell id={t.id} title={t.title} hook={t.hook} measures={t.measures} audience={t.audience} product={t.product} count={`${questionCount(t)} questions`} faq={t.faq} cta={t.cta} notice={t.assessmentNotice}>
        <StartButton toolId={t.id} />
        <h2 className="ln-h3" style={{ margin: '36px 0 12px' }}>What you get</h2>
        <div className="tl-card">
          <p><b>1.</b> Your score out of {questionCount(t) * 2} and a band ({t.bands.map((b) => b.label).join(', ')}), shown at once.</p>
          <p><b>2.</b> The full report when you give your email: your score in each of {t.areas.length} areas, your three biggest gaps and one fix for each.</p>
          <p><b>3.</b> One next step: {t.cta.primary.toLowerCase()}.</p>
        </div>
        <h2 className="ln-h3" style={{ margin: '36px 0 12px' }}>What the test checks</h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {t.areas.map((x) => (
            <div className="tl-card" key={x.name}>
              <h3>{x.name}</h3>
              <p>{x.why}</p>
              <p className="ln-small">Sample questions:</p>
              <ul style={{ margin: 0, paddingLeft: 20 }}>{x.questions.slice(0, Math.max(1, Math.min(2, x.questions.length - 1))).map((q) => <li key={q}>{q}</li>)}</ul>
            </div>
          ))}
        </div>
      </ToolShell>
    )
  }
  const a = AUDIENCES[slug as AudienceId]
  if (!a) notFound()
  const id = slug as AudienceId
  const own = toolsForAudience(id)
  const cards = founderToolCards(id)
  const schema = breadcrumbSchema([{ name: 'Free tools', path: '/tools' }, { name: a.short, path: `/tools/${id}` }])
  const afaq = AUDIENCE_FAQ[id]
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: afaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <>
      {ld(schema)}
      {ld(faqSchema)}
      <Nav />
      <main className="ln-page">
        <section className="ln-sec" style={{ paddingTop: 48 }}>
          <div className="ln-wrap">
            <p className="ln-small" style={{ marginBottom: 14 }}><Link href="/tools" className="ln-tlink">Free tools</Link> / {a.name}</p>
            <h1 className="ln-h1" style={{ fontSize: 'clamp(36px,5vw,64px)' }}>{a.line}</h1>
            <p className="ln-lead" style={{ marginTop: 16, maxWidth: 680 }}>Free tests for {a.name.toLowerCase()}. Each takes five minutes and ends with one plain next step.</p>
            <Edge audience={id} />
            {(id === 'incubators' || id === 'state-bodies') && (
              <p className="ln-small" style={{ margin: '0 0 18px', maxWidth: 680 }}><b>Not an official AIM or NITI Aayog assessment.</b> LabelNest is not affiliated with AIM, NITI Aayog, DST, DBT or DPIIT. These tests check your records against the questions assessments tend to ask; they do not predict an official score.</p>
            )}
            {id === 'state-bodies' && (
              <div className="ln-night" style={{ padding: 28, margin: '8px 0 28px' }}>
                <p className="ln-eyebrow">For state bodies and incubator networks, public or private: one ecosystem, three tests</p>
                <div className="tl-grid" style={{ marginTop: 10 }}>
                  <div><h3 className="ln-h3" style={{ fontSize: 24 }}>Test your ecosystem</h3><p>Can you tell your minister, board or funders, in a day, how your startups are really doing across every centre? Take the scorecard yourself. It is built for state and regional programmes.</p><Link href="/tools/state-ecosystem-scorecard" className="ln-btn light">Take the scorecard</Link></div>
                  <div><h3 className="ln-h3" style={{ fontSize: 24 }}>Test your centres</h3><p>Which of the incubators you run or fund could answer a funder tomorrow, and which run on a spreadsheet and memory? One link finds out.</p><Link href="/tools/groups/new?type=state&tool=incubator-operations-score" className="ln-btn light">Send to your centres</Link></div>
                  <div><h3 className="ln-h3" style={{ fontSize: 24 }}>Test your startups</h3><p>The founders across your centres: do they know their runway, their numbers, their story? Find out before the next investor does.</p><Link href="/tools/groups/new?type=state&tool=fundability-score" className="ln-btn light">Send to your startups</Link></div>
                </div>
              </div>
            )}
            <div className="tl-grid">
              {own.filter((t) => id !== 'state-bodies' || t.id !== 'state-ecosystem-scorecard' || false).map((t) => (
                id === 'state-bodies' ? null : (
                  <div className="tl-card" key={t.id}><h3>{t.title}</h3><p>{t.hook}</p><p className="tl-meta">{questionCount(t)} questions · 5 minutes</p><Link href={`/tools/${t.id}`} className="ln-btn" style={{ alignSelf: 'flex-start' }}>Take the test</Link></div>
                )
              ))}
              {id === 'incubators' && <div className="tl-card"><h3>{CALCULATOR.title}</h3><p>{CALCULATOR.hook}</p><p className="tl-meta">6 inputs · 1 minute</p><Link href={`/tools/${CALCULATOR.id}`} className="ln-btn" style={{ alignSelf: 'flex-start' }}>Calculate</Link></div>}
              {cards.map((c) => <div className="tl-card" key={c.href}><span className="tl-tag ex">Existing tool</span><h3>{c.title}</h3><p className="tl-meta">{c.note}</p><a href={c.href} className="ln-btn line" style={{ alignSelf: 'flex-start' }}>Open</a></div>)}
            </div>
            <h2 className="ln-h2" style={{ fontSize: 'clamp(26px,3vw,36px)', margin: '40px 0 12px' }}>What each test checks</h2>
            <div style={{ display: 'grid', gap: 14 }}>
              {own.map((t) => (
                <div className="tl-card" key={`d-${t.id}`}>
                  <h3><Link href={`/tools/${t.id}`} style={{ color: 'inherit' }}>{t.title}</Link></h3>
                  <p>{t.measures}</p>
                  <p className="tl-meta">For {a.name.toLowerCase()} · {questionCount(t)} questions · about 5 minutes · areas: {t.areas.map((x) => x.name).join(', ')}</p>
                </div>
              ))}
              {id === 'incubators' && (
                <div className="tl-card"><h3><Link href={`/tools/${CALCULATOR.id}`} style={{ color: 'inherit' }}>{CALCULATOR.title}</Link></h3><p>{CALCULATOR.measures}</p><p className="tl-meta">For incubators · 6 inputs · about 1 minute</p></div>
              )}
            </div>
            {id === 'funds' && <Surveys />}
            <div className="tl-faq" style={{ marginTop: 32 }}>
              <h2 className="ln-h3" style={{ marginBottom: 8 }}>Questions {a.short.toLowerCase()} ask</h2>
              {afaq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
            <div className="tl-notice"><b>Send it to your people.</b> Create one group link and see how {id === 'state-bodies' ? 'your centres and startups' : id === 'incubators' ? 'your startups' : id === 'funds' ? 'your portfolio companies' : 'others'} score together. <Link href="/tools/groups/new" className="ln-tlink">Create a group link</Link></div>
            <Shift />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
