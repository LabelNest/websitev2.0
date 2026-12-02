import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'
import { SECTIONS, visibleReviews } from '@/lib/annualReviews'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/annual-review', {
    title: 'The LabelNest Annual Review',
    description: 'An annual record of what LabelNest builds, learns and becomes. One permanent page every year, with the same sections.',
  })
}

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const head = { fontFamily: "'Bricolage Grotesque', sans-serif" } as const

export default function AnnualReviewIndex() {
  const reviews = visibleReviews()
  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section style={{ padding: '72px 28px 40px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ ...mono, fontSize: 10.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 14 }}>
              Every December · LabelNest
            </div>
            <h1 style={{ ...head, fontSize: 'clamp(34px,5vw,56px)', fontWeight: 800, letterSpacing: '-.035em', lineHeight: 1.04, color: 'var(--text)', margin: '0 0 14px' }}>
              The LabelNest <span style={{ fontWeight: 300, color: 'var(--text2)' }}>Annual Review</span>
            </h1>
            <p style={{ fontSize: 17, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 600, margin: 0 }}>
              An annual record of what we build, learn and become. Each year has its own permanent page, and every page answers the same questions, so you can see how LabelNest changes rather than read unrelated announcements.
            </p>
            <p style={{ ...head, fontSize: 'clamp(19px,2.4vw,24px)', fontWeight: 800, letterSpacing: '-.01em', lineHeight: 1.35, color: 'var(--text)', maxWidth: 600, margin: '22px 0 0' }}>
              We’re not announcing the outcome. We’re documenting the journey.
            </p>
          </div>
        </section>

        <section style={{ padding: '36px 28px 24px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gap: 18 }}>
            {reviews.map((r) => (
              <Link key={r.slug} href={`/annual-review/${r.slug}`} style={{ textDecoration: 'none' }}>
                <article style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '26px 28px' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
                    <span style={{ ...mono, fontSize: 10.5, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9A4B1F' }}>{r.edition}</span>
                    {r.state === 'in-progress' && <span style={{ fontSize: 12.5, color: 'var(--text3)' }}>In progress</span>}
                    {r.state === 'draft' && <span style={{ fontSize: 12.5, color: '#9A4B1F' }}>Draft, preview only</span>}
                  </div>
                  <h2 style={{ ...head, fontSize: 26, fontWeight: 800, letterSpacing: '-.02em', color: 'var(--text)', margin: '0 0 8px' }}>{r.title}</h2>
                  <p style={{ fontSize: 15.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{r.tagline}</p>
                </article>
              </Link>
            ))}
            <div style={{ border: '1px dashed var(--border)', borderRadius: 16, padding: '22px 28px' }}>
              <div style={{ ...mono, fontSize: 10.5, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 6 }}>Year 3 and beyond</div>
              <p style={{ fontSize: 15.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>A growing archive of LabelNest&apos;s journey. A new page opens each December.</p>
            </div>
          </div>
        </section>

        <section style={{ padding: '8px 28px 90px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ ...head, fontSize: 20, fontWeight: 800, color: 'var(--text)', margin: '0 0 14px' }}>The same {SECTIONS.length} sections, every year</h2>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 10 }}>
              {SECTIONS.map((s) => (
                <li key={s.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 16px', fontSize: 15, color: 'var(--text)' }}>
                  <span style={{ ...mono, fontSize: 11, color: 'var(--text3)', marginRight: 10 }}>{s.n}</span>{s.title}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
