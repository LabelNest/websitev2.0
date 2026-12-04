import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CopyLink from '@/components/CopyLink'
import { ReferenceLinks, SectionBody, SectionHead } from '@/components/AnnualReviewParts'
import { pageMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/announcements'
import GrowingNotice from '@/components/GrowingNotice'
import { ANNUAL_REVIEWS, SECTIONS, getReview, isVisible, sectionPath } from '@/lib/annualReviews'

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
    title: `${r.title}, LabelNest Annual Review ${r.edition.split(" · ")[0]}`,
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
    headline: `${r.title}: LabelNest Annual Review ${r.edition.split(" · ")[0]}`,
    description: r.tagline,
    ...(r.published ? { datePublished: r.published } : {}),
    publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', logo: { '@type': 'ImageObject', url: `${SITE_URL}/og-default.png` } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <article style={{ padding: '56px 28px 24px' }}>
          <div style={{ maxWidth: 880, margin: '0 auto' }}>
            <Link href="/annual-review" style={{ fontSize: 13.5, color: 'var(--text3)', textDecoration: 'none' }}>← The Annual Review</Link>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', margin: '22px 0 12px' }}>
              <span style={{ ...mono, fontSize: 10.5, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9A4B1F' }}>{r.edition}</span>
              {inProgress && <span style={{ fontSize: 13, color: 'var(--text3)' }}>In progress. Published in December.</span>}
              {r.state === 'draft' && <span style={{ fontSize: 13, color: '#9A4B1F' }}>Draft, visible on preview only</span>}
            </div>
            <h1 style={{ ...head, fontSize: 'clamp(30px,4.6vw,50px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, color: 'var(--text)', margin: '0 0 14px' }}>{r.title}</h1>
            <p style={{ fontSize: 19, lineHeight: 1.6, color: 'var(--text2)', margin: '0 0 18px' }}>{r.tagline}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', padding: '14px 0 18px', borderBottom: '1px solid var(--border)' }}>
              <CopyLink text={url} label="Copy link" copiedLabel="Link copied" />
            </div>
            {!inProgress && <nav aria-label="Sections" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '16px 0 0' }}>
              {SECTIONS.map((s) => (
                <Link key={s.id} href={sectionPath(r.slug, s.id)} style={{ fontSize: 13, color: 'var(--text2)', border: '1px solid var(--border)', borderRadius: 20, padding: '4px 12px', textDecoration: 'none' }}>{s.n} {s.title}</Link>
              ))}
            </nav>}

            {!inProgress && r.slug === 'year-1' && (
              <video src="/videos/annual-review/year-1.webm" autoPlay muted loop controls playsInline preload="auto" aria-label="Year 1 in one minute"
                style={{ width: '100%', display: 'block', margin: '28px 0 8px', borderRadius: 16, border: '1px solid var(--border)', background: '#fff' }} />
            )}

            {inProgress && <GrowingNotice edition={r.edition} />}

            {!inProgress && SECTIONS.map((s) => (
              <section key={s.id}>
                <SectionHead r={r} id={s.id} />
                <SectionBody r={r} id={s.id} />
                <ReferenceLinks id={s.id} />
              </section>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', margin: '64px 0 0', paddingTop: 20, borderTop: '1px solid var(--border)', fontSize: 14.5 }}>
              {prev ? <Link href={`/annual-review/${prev.slug}`} style={{ color: 'var(--text2)', textDecoration: 'none' }}>← {prev.edition.split(' · ')[0]} · {prev.title}</Link> : <span />}
              {later ? <Link href={`/annual-review/${later.slug}`} style={{ color: 'var(--text2)', textDecoration: 'none' }}>{later.edition.split(' · ')[0]} · {later.title} →</Link> : <span />}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
