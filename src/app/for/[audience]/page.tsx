import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'
import { HUBS, hubBySlug } from '@/lib/resources'

type Props = { params: Promise<{ audience: string }> }

export const revalidate = 3600
export const dynamicParams = false
export function generateStaticParams() { return HUBS.map(h => ({ audience: h.slug })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { audience } = await params
  const h = hubBySlug(audience)
  if (!h) return { title: 'LabelNest' }
  return pageMetadata(`/for/${audience}`, { title: h.title, description: h.description })
}

const box = { background: 'var(--surface)', border: '1px solid rgba(14,27,46,.08)', borderRadius: 14, padding: '12px 16px', marginBottom: 10 } as const

export default async function HubPage({ params }: Props) {
  const { audience } = await params
  const h = hubBySlug(audience)
  if (!h) notFound()
  const crumbs = breadcrumbSchema([{ name: 'Who we serve', path: '/who-we-serve' }, { name: h.h1, path: `/for/${h.slug}` }])
  const list = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: h.h1, description: h.description, url: `https://labelnest.in/for/${h.slug}`,
    mainEntity: { '@type': 'ItemList', itemListElement: h.groups.flatMap(g => g.links).map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.label, url: l.href.startsWith('http') ? l.href : `https://labelnest.in${l.href}` })) },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px 72px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>
            <Link href="/who-we-serve" style={{ color: 'inherit' }}>Who we serve</Link>
          </div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(28px,4.2vw,42px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, color: 'var(--text)', margin: '0 0 16px' }}>{h.h1.charAt(0).toUpperCase() + h.h1.slice(1)}</h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, margin: '0 0 8px' }}>{h.lead}</p>
          {h.groups.map(g => (
            <div key={g.heading}>
              <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 20, fontWeight: 800, margin: '30px 0 10px' }}>{g.heading}</h2>
              {g.links.map(l => (
                <div key={l.href} style={box}>
                  {l.external
                    ? <a href={l.href} style={{ fontWeight: 700 }}>{l.label}</a>
                    : <Link href={l.href} style={{ fontWeight: 700 }}>{l.label}</Link>}
                  <p style={{ margin: '4px 0 0', lineHeight: 1.55, fontSize: 15 }}>{l.note}</p>
                </div>
              ))}
            </div>
          ))}
          <p style={{ marginTop: 28, fontSize: 14 }}>Not your group? See <Link href="/who-we-serve">everyone LabelNest serves</Link>.</p>
        </section>
      </main>
      <Footer />
    </>
  )
}
