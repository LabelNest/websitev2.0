import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'
import { PLAYBOOKS, bySlug, CHECKED, CHECKED_LABEL, SETUP_URL } from '@/lib/playbooks'
import { FOUNDER_TOOLS, PLAYBOOK_TOOLS, toolHref } from '@/lib/founderTools'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return PLAYBOOKS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = bySlug(slug)
  if (!p) return { title: 'Playbook | LabelNest' }
  const base = await pageMetadata(`/briefings/playbooks/${slug}`, { title: p.seoTitle, description: p.description })
  return { ...base, openGraph: { ...base.openGraph, type: 'article', modifiedTime: CHECKED } }
}

const box = { background: 'var(--surface)', border: '1px solid rgba(14,27,46,.08)', borderRadius: 14 } as const
const h2 = { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '34px 0 10px' } as const

export default async function PlaybookPage({ params }: Props) {
  const { slug } = await params
  const p = bySlug(slug)
  if (!p) notFound()
  const url = `https://labelnest.in/briefings/playbooks/${p.slug}`
  const related = p.related.map(bySlug).filter((x): x is NonNullable<typeof x> => !!x)

  const article = {
    '@context': 'https://schema.org', '@type': 'HowTo', name: p.h1, description: p.description, url, dateModified: CHECKED,
    publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', logo: { '@type': 'ImageObject', url: 'https://labelnest.in/og-default.png' } },
    step: [
      { '@type': 'HowToStep', name: 'Add the NestLens connector', text: "In your assistant's connector or MCP settings, add the NestLens connector using the address on the setup page." },
      { '@type': 'HowToStep', name: 'Sign in', text: 'Sign in with your NestLens login when asked.' },
      { '@type': 'HowToStep', name: 'Ask', text: p.prompt },
    ],
  }
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  const crumbs = breadcrumbSchema([{ name: 'Briefings', path: '/briefings' }, { name: 'Prompt playbooks', path: '/briefings/playbooks' }, { name: p.h1, path: `/briefings/playbooks/${p.slug}` }])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '48px 24px 72px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>
            <Link href="/briefings" style={{ color: 'inherit' }}>Briefings</Link> · <Link href="/briefings/playbooks" style={{ color: 'inherit' }}>Playbooks</Link> · {p.area}
          </div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(28px,4.2vw,42px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, color: 'var(--text)', marginBottom: 10 }}>{p.h1}</h1>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 20 }}>For {p.who.toLowerCase()} · Last checked {CHECKED_LABEL}</div>

          <p style={{ ...box, padding: '16px 18px', fontSize: 16, lineHeight: 1.7, color: 'var(--text)' }}><strong>Quick answer.</strong> {p.answer}</p>

          <h2 style={h2}>The prompt</h2>
          <div style={{ ...box, padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", fontSize: 13.5, lineHeight: 1.6, color: 'var(--text)', whiteSpace: 'pre-wrap' }}>{p.prompt}</div>
          <div style={{ fontSize: 12.5, color: 'var(--text3)', marginTop: 8 }}>The connector tools used: {p.tools.join(', ')}.</div>

          {p.sample && (
            <>
              <h2 style={h2}>What comes back</h2>
              <p style={{ fontSize: 13.5, color: 'var(--text2)', margin: '0 0 8px' }}>{p.sample.caption}. A real query, run on {CHECKED_LABEL}; results change as Atlas is updated.</p>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, ...box }}>
                  <thead><tr>{p.sample.cols.map(c => <th key={c} style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid rgba(14,27,46,.1)', color: 'var(--text2)', fontWeight: 700 }}>{c}</th>)}</tr></thead>
                  <tbody>{p.sample.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ padding: '9px 12px', borderBottom: '1px solid rgba(14,27,46,.06)', color: 'var(--text)', verticalAlign: 'top' }}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
              {p.sample.note && <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 8 }}>{p.sample.note}</p>}
            </>
          )}

          {p.example && (
            <>
              <h2 style={h2}>What the preview looks like</h2>
              <p style={{ fontSize: 13.5, color: 'var(--text2)', margin: '0 0 8px' }}>{p.example.caption}. These names are invented; no real data is shown.</p>
              <div style={{ ...box, padding: '14px 16px', fontSize: 14, lineHeight: 1.7, color: 'var(--text)' }}>{p.example.lines.map((l, i) => <div key={i}>{l}</div>)}</div>
            </>
          )}

          <h2 style={h2}>{p.sample ? 'What to expect' : 'What you get'}</h2>
          <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, lineHeight: 1.7, color: 'var(--text)' }}>{p.comes.map((c, i) => <li key={i} style={{ marginBottom: 4 }}>{c}</li>)}</ul>

          <h2 style={h2}>Set it up in three steps</h2>
          <ol style={{ margin: 0, paddingLeft: 20, fontSize: 15, lineHeight: 1.7, color: 'var(--text)' }}>
            <li>In your assistant&apos;s connector or MCP settings, add the NestLens connector using the address on the setup page.</li>
            <li>Sign in with your NestLens login when asked.</li>
            <li>Paste the prompt above.</li>
          </ol>
          <p style={{ marginTop: 14 }}>
            <a href={SETUP_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#1F3A5F', color: '#fff', fontWeight: 600, fontSize: 14, padding: '11px 18px', borderRadius: 10, textDecoration: 'none' }}>Open the setup page</a>
          </p>
          <p style={{ fontSize: 13, color: 'var(--text3)' }}>The connector uses MCP, the open standard, so it works with assistants that support remote connectors, such as Claude, ChatGPT, Gemini and Cursor. The setup page walks through the current steps.</p>

          <h2 style={h2}>Questions</h2>
          {p.faqs.map(([q, a]) => (
            <details key={q} style={{ ...box, padding: '10px 14px', marginBottom: 8 }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--text)' }}>{q}</summary>
              <p style={{ margin: '8px 0 2px', fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)' }}>{a}</p>
            </details>
          ))}

          {(PLAYBOOK_TOOLS[p.slug] ?? []).length > 0 && (
            <>
              <h2 style={h2}>Free founder tools</h2>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, lineHeight: 1.8 }}>
                {(PLAYBOOK_TOOLS[p.slug] ?? []).map(k => (
                  <li key={k}>{FOUNDER_TOOLS[k].blurb.split(FOUNDER_TOOLS[k].anchor)[0]}<a href={toolHref(k, p.slug)}>{FOUNDER_TOOLS[k].anchor}</a>{FOUNDER_TOOLS[k].blurb.split(FOUNDER_TOOLS[k].anchor)[1]}</li>
                ))}
              </ul>
            </>
          )}

          {related.length > 0 && (
            <>
              <h2 style={h2}>Related playbooks</h2>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, lineHeight: 1.8 }}>
                {related.map(r => <li key={r.slug}><Link href={`/briefings/playbooks/${r.slug}`}>{r.h1}</Link></li>)}
              </ul>
            </>
          )}
          <p style={{ marginTop: 30, fontSize: 13 }}><Link href="/briefings/playbooks">All prompt playbooks</Link></p>
        </article>
      </main>
      <Footer />
    </>
  )
}
