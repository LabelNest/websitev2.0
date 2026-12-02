import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CopyLink from '@/components/CopyLink'
import { ReferenceLinks, SectionBody, SectionHead } from '@/components/AnnualReviewParts'
import { pageMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/announcements'
import { ANNUAL_REVIEWS, SECTIONS, getReview, getSectionBySlug, isVisible, sectionPath } from '@/lib/annualReviews'

type Props = { params: Promise<{ year: string; section: string }> }

export const revalidate = 300

export function generateStaticParams() {
  return ANNUAL_REVIEWS.flatMap((r) => SECTIONS.map((s) => ({ year: r.slug, section: s.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, section } = await params
  const r = getReview(year)
  const sec = getSectionBySlug(section)
  if (!r || !sec || !isVisible(r)) return { title: 'Annual Review — LabelNest' }
  const base = await pageMetadata(`/annual-review/${year}/${section}`, {
    title: `${sec.title}, ${r.title}: LabelNest Annual Review ${r.edition.split(" · ")[0]}`,
    description: `${sec.title} from the LabelNest Annual Review ${r.edition.split(" · ")[0]}, ${r.title}.`,
  })
  return { ...base, robots: r.state === 'draft' ? { index: false, follow: false } : undefined }
}

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const head = { fontFamily: "'Bricolage Grotesque', sans-serif" } as const

export default async function AnnualReviewSectionPage({ params }: Props) {
  const { year, section } = await params
  const r = getReview(year)
  const sec = getSectionBySlug(section)
  if (!r || !sec || !isVisible(r)) notFound()
  const url = `${SITE_URL}${sectionPath(r.slug, sec.id)}`
  const i = SECTIONS.findIndex((s) => s.id === sec.id)
  const prev = SECTIONS[i - 1]
  const next = SECTIONS[i + 1]

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <article style={{ padding: '56px 28px 24px' }}>
          <div style={{ maxWidth: 880, margin: '0 auto' }}>
            <Link href={`/annual-review/${r.slug}`} style={{ fontSize: 13.5, color: 'var(--text3)', textDecoration: 'none' }}>← {r.title}, the full review</Link>
            <div style={{ ...mono, fontSize: 10.5, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9A4B1F', margin: '22px 0 12px' }}>
              Annual Review · {r.edition}
              {r.state === 'draft' && <span style={{ marginLeft: 10, color: '#9A4B1F' }}>Draft, visible on preview only</span>}
            </div>
            <h1 style={{ ...head, fontSize: 'clamp(28px,4.2vw,44px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.1, color: 'var(--text)', margin: '0 0 14px' }}>{sec.title}</h1>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', padding: '6px 0 14px', borderBottom: '1px solid var(--border)' }}>
              <CopyLink text={url} label="Copy link to this section" copiedLabel="Link copied" />
            </div>

            <SectionHead r={r} id={sec.id} standalone />
            <SectionBody r={r} id={sec.id} />
            <ReferenceLinks id={sec.id} />

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', margin: '56px 0 0', paddingTop: 20, borderTop: '1px solid var(--border)', fontSize: 14.5 }}>
              {prev ? <Link href={sectionPath(r.slug, prev.id)} style={{ color: 'var(--text2)', textDecoration: 'none' }}>← {prev.title}</Link> : <span />}
              {next ? <Link href={sectionPath(r.slug, next.id)} style={{ color: 'var(--text2)', textDecoration: 'none' }}>{next.title} →</Link> : <span />}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
