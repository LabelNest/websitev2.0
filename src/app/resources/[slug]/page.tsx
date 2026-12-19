import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'
import { RESOURCES, resourceBySlug, orbitHref, RESOURCES_CHECKED, PRODUCT_SENTENCE, ORBIT_FORM_BUILDER_URL } from '@/lib/resources'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 3600
export const dynamicParams = false
export function generateStaticParams() { return RESOURCES.map(r => ({ slug: r.slug })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const r = resourceBySlug(slug)
  if (!r) return { title: 'Resource' }
  return pageMetadata(`/resources/${slug}`, { title: r.title, description: r.description })
}

const box = { background: 'var(--surface)', border: '1px solid rgba(14,27,46,.08)', borderRadius: 14 } as const
const h2 = { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '34px 0 10px' } as const

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params
  const r = resourceBySlug(slug)
  if (!r) notFound()
  const url = `https://labelnest.in/resources/${r.slug}`
  const related = r.related.map(resourceBySlug).filter((x): x is NonNullable<typeof x> => !!x)
  const article = {
    '@context': 'https://schema.org', '@type': 'WebPage', name: r.h1, description: r.description, url, dateModified: RESOURCES_CHECKED,
    publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', logo: { '@type': 'ImageObject', url: 'https://labelnest.in/og-default.png' } },
  }
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: r.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  const crumbs = breadcrumbSchema([{ name: 'Resources', path: '/resources' }, { name: r.h1, path: `/resources/${r.slug}` }])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '48px 24px 72px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>
            <Link href="/resources" style={{ color: 'inherit' }}>Resources</Link> · Incubators
          </div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(28px,4.2vw,42px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, color: 'var(--text)', margin: '0 0 16px' }}>{r.h1.charAt(0).toUpperCase() + r.h1.slice(1)}</h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--text2)', margin: '0 0 22px' }}>{r.lead}</p>
          {r.file && (
            <>
              <p style={{ margin: '0 0 8px' }}><a className="ln-btn" href={r.file} download>{r.fileLabel}</a></p>
              <p style={{ fontSize: 13, color: 'var(--text3)', margin: '0 0 8px' }}>Free. Checked {RESOURCES_CHECKED}. A general template: adapt it to your programme and to any scheme you report to.</p>
            </>
          )}
          {!r.file && <p style={{ fontSize: 13, color: 'var(--text3)', margin: '0 0 8px' }}>Checked {RESOURCES_CHECKED}.</p>}

          {r.columns && (
            <>
              <h2 style={h2}>What is in it</h2>
              <div style={{ ...box, padding: '14px 18px' }}>
                <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>{r.columns.map(c => <li key={c}>{c}</li>)}</ul>
              </div>
            </>
          )}
          {r.steps && (
            <>
              <h2 style={h2}>How to use it</h2>
              <ol style={{ paddingLeft: 20, lineHeight: 1.8, margin: 0 }}>{r.steps.map(s => <li key={s}>{s}</li>)}</ol>
            </>
          )}
          {r.sections?.map(sec => (
            <section key={sec.heading}>
              <h2 style={h2}>{sec.heading}</h2>
              {sec.paragraphs?.map(p => <p key={p} style={{ lineHeight: 1.7, margin: '0 0 12px' }}>{p}</p>)}
              {sec.items && (sec.ordered
                ? <ol style={{ paddingLeft: 20, lineHeight: 1.8, margin: 0 }}>{sec.items.map(i => <li key={i}>{i}</li>)}</ol>
                : <ul style={{ paddingLeft: 18, lineHeight: 1.8, margin: 0 }}>{sec.items.map(i => <li key={i}>{i}</li>)}</ul>)}
            </section>
          ))}
          {r.sources && (
            <>
              <h2 style={h2}>Official sources</h2>
              <ul style={{ paddingLeft: 18, lineHeight: 1.9, margin: 0 }}>{r.sources.map(x => <li key={x.href}><a href={x.href} rel="noopener noreferrer" target="_blank">{x.label}</a></li>)}</ul>
            </>
          )}
          {r.note && <p style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.6, margin: '22px 0 0' }}>{r.note}</p>}

          <h2 style={h2}>Run the whole programme in Orbit</h2>
          <p style={{ lineHeight: 1.6, margin: '0 0 12px' }}>{PRODUCT_SENTENCE.orbit} Application intake, screening, evaluation rounds and cohort onboarding sit in one workspace, so what you track on paper becomes live programme data.</p>
          <p style={{ margin: 0 }}><a className="ln-btn line" href={orbitHref(r.orbitCampaign)}>See Orbit</a></p>

          <h2 style={h2}>Questions</h2>
          {r.faqs.map(([q, a]) => (
            <details key={q} style={{ ...box, padding: '12px 16px', marginBottom: 8 }}>
              <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{q}</summary>
              <p style={{ margin: '8px 0 0', lineHeight: 1.6 }}>{a}</p>
            </details>
          ))}

          <h2 style={h2}>More for incubators</h2>
          <ul style={{ paddingLeft: 18, lineHeight: 1.9, margin: 0 }}>
            {related.map(x => <li key={x.slug}><Link href={`/resources/${x.slug}`}>{x.h1.charAt(0).toUpperCase() + x.h1.slice(1)}</Link></li>)}
            <li><a href={ORBIT_FORM_BUILDER_URL}>Incubator application form builder</a></li>
            <li><Link href="/who-we-serve/incubator">LabelNest for incubators and accelerators</Link></li>
            <li><Link href="/for/incubators-and-ecosystem-builders">All resources for incubators and ecosystem builders</Link></li>
          </ul>
        </article>
      </main>
      <Footer />
    </>
  )
}
