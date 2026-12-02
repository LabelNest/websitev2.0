import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CopyLink from '@/components/CopyLink'
import { pageMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/announcements'
import { ANNUAL_REVIEWS, METRIC_KEYS, SECTIONS, SECTION_LINKS, getReview, isVisible, type Item, type ProductStatus } from '@/lib/annualReviews'

type Props = { params: Promise<{ year: string }> }

export const revalidate = 300

export function generateStaticParams() {
  return ANNUAL_REVIEWS.map((r) => ({ year: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params
  const r = getReview(year)
  if (!r || !isVisible(r)) return { title: 'Annual Review — LabelNest' }
  const base = await pageMetadata(`/annual-review/${year}`, {
    title: `${r.title}, LabelNest Annual Review ${r.slug}`,
    description: r.tagline,
  })
  return {
    ...base,
    robots: r.state === 'draft' ? { index: false, follow: false } : undefined,
    openGraph: { ...base.openGraph, type: 'article', ...(r.published ? { publishedTime: r.published } : {}) },
  }
}

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const head = { fontFamily: "'Bricolage Grotesque', sans-serif" } as const
const STATUS: Record<ProductStatus, { bg: string; fg: string }> = {
  Live: { bg: '#DCFCE7', fg: '#166534' },
  Completed: { bg: '#E0E7FF', fg: '#3730A3' },
  Experimental: { bg: '#FEF3C7', fg: '#92400E' },
  Paused: { bg: '#E5E7EB', fg: '#374151' },
}

function SmartLink({ href, children, style }: { href: string; children: React.ReactNode; style?: React.CSSProperties }) {
  const external = /^https?:\/\//.test(href)
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" style={style}>{children}</a>
    : <Link href={href} style={style}>{children}</Link>
}

function SectionHead({ n, title, id }: { n: string; title: string; id: string }) {
  return (
    <div id={id} style={{ scrollMarginTop: 84, margin: '56px 0 16px', borderTop: '2px solid var(--border)', paddingTop: 18 }}>
      <div style={{ ...mono, fontSize: 10.5, letterSpacing: '.12em', color: '#9A4B1F', marginBottom: 6 }}>{n}</div>
      <h2 style={{ ...head, fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--text)', margin: 0 }}>
        {title}{' '}
        <a href={`#${id}`} aria-label={`Link to ${title}`} style={{ color: 'var(--text3)', textDecoration: 'none', fontWeight: 400, fontSize: 18 }}>#</a>
      </h2>
    </div>
  )
}

function GoDeeper({ id }: { id: (typeof SECTIONS)[number]['id'] }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '16px 0 0' }}>
      <span style={{ ...mono, fontSize: 10, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text3)' }}>Go deeper</span>
      {SECTION_LINKS[id].map((l) => (
        <SmartLink key={l.href + l.label} href={l.href} style={{ fontSize: 13, color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 20, padding: '4px 12px', textDecoration: 'none', background: 'var(--surface)' }}>{l.label} →</SmartLink>
      ))}
    </div>
  )
}

function Items({ items, empty }: { items: Item[]; empty: string }) {
  if (items.length === 0) return <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>{empty}</p>
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14 }}>
      {items.map((c) => (
        <section key={c.title} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 22px' }}>
          <h3 style={{ ...head, fontWeight: 800, fontSize: 17, color: 'var(--text)', margin: '0 0 6px' }}>{c.title}</h3>
          <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{c.text}</p>
        </section>
      ))}
    </div>
  )
}

export default async function AnnualReviewPage({ params }: Props) {
  const { year } = await params
  const r = getReview(year)
  if (!r || !isVisible(r)) notFound()
  const url = `${SITE_URL}/annual-review/${r.slug}`
  const inProgress = r.state === 'in-progress'
  const prev = ANNUAL_REVIEWS.filter((x) => x.slug < r.slug && isVisible(x)).sort((a, b) => b.slug.localeCompare(a.slug))[0]
  const later = ANNUAL_REVIEWS.filter((x) => x.slug > r.slug && isVisible(x)).sort((a, b) => a.slug.localeCompare(b.slug))[0]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${r.title}: LabelNest Annual Review ${r.slug}`,
    description: r.tagline,
    ...(r.published ? { datePublished: r.published } : {}),
    publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', logo: { '@type': 'ImageObject', url: `${SITE_URL}/og-default.png` } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
  const sec = (id: (typeof SECTIONS)[number]['id']) => SECTIONS.find((s) => s.id === id)!

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <article style={{ padding: '56px 28px 24px' }}>
          <div style={{ maxWidth: 880, margin: '0 auto' }}>
            <Link href="/annual-review" style={{ fontSize: 13.5, color: 'var(--text3)', textDecoration: 'none' }}>← The Annual Review</Link>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', margin: '22px 0 12px' }}>
              <span style={{ ...mono, fontSize: 10.5, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9A4B1F' }}>{r.slug} · {r.edition}</span>
              {inProgress && <span style={{ fontSize: 13, color: 'var(--text3)' }}>In progress. Published in December.</span>}
              {r.state === 'draft' && <span style={{ fontSize: 13, color: '#9A4B1F' }}>Draft, visible on preview only</span>}
            </div>
            <h1 style={{ ...head, fontSize: 'clamp(30px,4.6vw,50px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, color: 'var(--text)', margin: '0 0 14px' }}>{r.title}</h1>
            <p style={{ fontSize: 19, lineHeight: 1.6, color: 'var(--text2)', margin: '0 0 18px' }}>{r.tagline}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', padding: '14px 0 18px', borderBottom: '1px solid var(--border)' }}>
              <CopyLink text={url} label="Copy link" copiedLabel="Link copied" />
            </div>
            <nav aria-label="Sections" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '16px 0 0' }}>
              {SECTIONS.map((s) => (
                <a key={s.id} href={`#${s.id}`} style={{ fontSize: 13, color: 'var(--text2)', border: '1px solid var(--border)', borderRadius: 20, padding: '4px 12px', textDecoration: 'none' }}>{s.n} {s.title}</a>
              ))}
            </nav>

            <SectionHead id="letter" n={sec('letter').n} title={sec('letter').title} />
            {r.letter ? (
              <div>
                {r.letter.paragraphs.map((t, i) => <p key={i} style={{ fontSize: 17, lineHeight: 1.8, color: 'var(--text2)', margin: '0 0 16px' }}>{t}</p>)}
                <p style={{ fontSize: 15.5, color: 'var(--text)', fontWeight: 600, margin: '8px 0 0' }}>{r.letter.signature}</p>
                {r.quotes && r.quotes.length > 0 && (
                  <div style={{ display: 'grid', gap: 14, margin: '28px 0 0' }}>
                    {r.quotes.map((q) => (
                      <blockquote key={q.text} style={{ margin: 0, borderLeft: '3px solid var(--brass-line)', padding: '4px 0 4px 18px' }}>
                        <p style={{ ...head, fontSize: 20, fontWeight: 700, lineHeight: 1.45, color: 'var(--text)', margin: '0 0 6px' }}>{q.text}</p>
                        <cite style={{ fontSize: 13.5, color: 'var(--text3)', fontStyle: 'normal' }}>{q.by}</cite>
                      </blockquote>
                    ))}
                  </div>
                )}
              </div>
            ) : <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>{inProgress ? "The founder's letter is written at the end of the year." : "The founder's letter will be added before publication."}</p>}

            <GoDeeper id="letter" />

            <SectionHead id="glance" n={sec('glance').n} title={sec('glance').title} />
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 12, margin: 0 }}>
              {METRIC_KEYS.map((m) => {
                const liveCount = r.products.filter((x) => x.status === 'Live').length
                const v = r.metrics[m.key] ?? (m.key === 'products' && liveCount > 0 ? { value: String(liveCount), note: 'Products with Live status below' } : undefined)
                return (
                  <div key={m.key} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: '3px solid var(--brass-line)', borderRadius: 12, padding: '14px 16px' }}>
                    <dt style={{ ...mono, fontSize: 9.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 6 }}>{m.label}</dt>
                    <dd style={{ margin: 0 }}>
                      {v ? <span style={{ ...head, fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', color: 'var(--text)' }}>{v.value}</span> : <span style={{ fontSize: 14, color: 'var(--text3)' }}>{inProgress ? 'Recorded in December' : 'Not recorded this year'}</span>}
                      {v?.note && <div style={{ fontSize: 12.5, lineHeight: 1.45, color: 'var(--text3)', marginTop: 4 }}>{v.note}</div>}
                    </dd>
                  </div>
                )
              })}
            </dl>
            {r.asOf && <p style={{ fontSize: 13, color: 'var(--text3)', margin: '12px 0 0' }}>Figures frozen on {r.asOf}.</p>}
            {r.definitions && <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: 'var(--text3)' }}>{r.definitions.map((d) => <li key={d}>{d}</li>)}</ul>}

            <GoDeeper id="glance" />

            <SectionHead id="products" n={sec('products').n} title={sec('products').title} />
            {r.products.length === 0 ? <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>Each product is listed here with its status: Completed, Live, Paused or Experimental.</p> : (
              <div style={{ display: 'grid', gap: 12 }}>
                {r.products.map((p) => (
                  <section key={p.name} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 22px' }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 6 }}>
                      <h3 style={{ ...head, fontWeight: 800, fontSize: 18, color: 'var(--text)', margin: 0 }}>{p.href ? <SmartLink href={p.href} style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: 'var(--border)', textUnderlineOffset: 4 }}>{p.name} →</SmartLink> : p.name}</h3>
                      <span style={{ ...mono, fontSize: 10, letterSpacing: '.08em', textTransform: 'uppercase', background: STATUS[p.status].bg, color: STATUS[p.status].fg, borderRadius: 20, padding: '3px 10px' }}>{p.status}</span>
                    </div>
                    <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{p.text}</p>
                  </section>
                ))}
              </div>
            )}

            <GoDeeper id="products" />

            <SectionHead id="data" n={sec('data').n} title={sec('data').title} />
            <Items items={r.data} empty="Datasets, coverage, quality and verification work." />

            <GoDeeper id="data" />

            <SectionHead id="people" n={sec('people').n} title={sec('people').title} />
            <Items items={r.people} empty={inProgress ? 'Who joined, teams formed and processes introduced.' : 'Not recorded this year.'} />

            <h3 style={{ ...head, fontWeight: 800, fontSize: 19, color: 'var(--text)', margin: '30px 0 12px' }}>What the team says</h3>
            {r.team.length === 0 ? (
              <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>{inProgress ? 'In their own words: what the team thinks of the year.' : "The team's own words will be added before publication."}</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14 }}>
                {r.team.map((t) => (
                  <figure key={t.name} style={{ margin: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px' }}>
                    <blockquote style={{ margin: 0, fontSize: 15.5, lineHeight: 1.7, color: 'var(--text)' }}>{t.text}</blockquote>
                    <figcaption style={{ marginTop: 12, fontSize: 13.5, color: 'var(--text3)' }}><strong style={{ color: 'var(--text)' }}>{t.name}</strong> · {t.role}</figcaption>
                  </figure>
                ))}
              </div>
            )}

            <GoDeeper id="people" />

            <SectionHead id="lessons" n={sec('lessons').n} title={sec('lessons').title} />
            <Items items={r.lessons} empty="What we tried, what we paused and what it taught us." />

            <GoDeeper id="lessons" />

            <SectionHead id="highlights" n={sec('highlights').n} title={sec('highlights').title} />
            <Items items={r.highlights} empty="What shipped, what was won, what was recognised." />

            <GoDeeper id="highlights" />

            <SectionHead id="next" n={sec('next').n} title={sec('next').title} />
            <Items items={r.next} empty="The direction for the following year." />

            <GoDeeper id="next" />

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', margin: '64px 0 0', paddingTop: 20, borderTop: '1px solid var(--border)', fontSize: 14.5 }}>
              {prev ? <Link href={`/annual-review/${prev.slug}`} style={{ color: 'var(--text2)', textDecoration: 'none' }}>← {prev.slug} · {prev.title}</Link> : <span />}
              {later ? <Link href={`/annual-review/${later.slug}`} style={{ color: 'var(--text2)', textDecoration: 'none' }}>{later.slug} · {later.title} →</Link> : <span />}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
