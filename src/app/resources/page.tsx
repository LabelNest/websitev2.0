import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'
import { RESOURCES, HUBS } from '@/lib/resources'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/resources', {
    title: 'Free resources for incubators and founders',
    description: 'Free templates and guides for incubator programmes: mentor log, cohort tracking, evaluation rubric, utilisation certificate and how to start.',
  })
}

const box = { background: 'var(--surface)', border: '1px solid rgba(14,27,46,.08)', borderRadius: 14, padding: '16px 18px', marginBottom: 12 } as const

export default function ResourcesIndex() {
  const crumbs = breadcrumbSchema([{ name: 'Resources', path: '/resources' }])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section style={{ maxWidth: 760, margin: '0 auto', padding: '48px 24px 72px' }}>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(28px,4.2vw,42px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, color: 'var(--text)', margin: '0 0 16px' }}>Free resources for incubators</h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, margin: '0 0 24px' }}>Free templates and guides for running an incubator or accelerator programme in India. Download, adapt and keep them.</p>
          {RESOURCES.map(r => (
            <div key={r.slug} style={box}>
              <h2 style={{ fontSize: 18, margin: '0 0 6px' }}><Link href={`/resources/${r.slug}`}>{r.h1.charAt(0).toUpperCase() + r.h1.slice(1)}</Link></h2>
              <p style={{ margin: 0, lineHeight: 1.6 }}>{r.description}</p>
            </div>
          ))}
          <h2 style={{ fontSize: 20, margin: '30px 0 10px' }}>Find your page</h2>
          <ul style={{ paddingLeft: 18, lineHeight: 1.9, margin: 0 }}>{HUBS.map(h => <li key={h.slug}><Link href={`/for/${h.slug}`}>{h.h1}</Link></li>)}</ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
