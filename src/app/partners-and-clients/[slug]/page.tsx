import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'
import { PARTNERS, PARTNER_GROUPS, getPartner } from '@/lib/partners'
import { getAnnouncement } from '@/lib/announcements'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return PARTNERS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = getPartner(slug)
  if (!p) return { title: 'Partner' }
  const base = await pageMetadata(`/partners-and-clients/${slug}`, { title: `${p.name}, LabelNest partner`, description: p.summary })
  return p.unlisted ? { ...base, robots: { index: false, follow: false } } : base
}

export default async function PartnerPage({ params }: Props) {
  const { slug } = await params
  const p = getPartner(slug)
  if (!p) notFound()
  const group = PARTNER_GROUPS.find((g) => g.key === p.group)
  const announcement = p.announcementSlug ? getAnnouncement(p.announcementSlug) : undefined
  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section style={{ padding: '72px 28px 80px' }}>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <Link href="/partners-and-clients" style={{ fontSize: 14, color: 'var(--text3)', textDecoration: 'none' }}>Partners and clients</Link>
            <p style={{ font: '600 12px var(--font-sans),sans-serif', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--pink)', margin: '22px 0 12px' }}>{group?.title}</p>
            {p.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.logo} alt={`${p.name} logo`} style={{ maxHeight: 56, maxWidth: 240, objectFit: 'contain', display: 'block', marginBottom: 18 }} />
            )}
            <h1 style={{ fontFamily: 'var(--font-serif),Georgia,serif', fontWeight: 400, fontSize: 'clamp(34px,5vw,54px)', lineHeight: 1.08, letterSpacing: '-.01em', color: 'var(--text)', margin: '0 0 20px' }}>{p.name}</h1>
            {p.about.map((t, i) => <p key={i} style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--text2)', margin: '0 0 16px' }}>{t}</p>)}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 28, fontSize: 15 }}>
              {announcement && <Link href={`/announcements/${announcement.slug}`} style={{ color: 'var(--text)', fontWeight: 600 }}>Read the announcement</Link>}
              {p.url && <span>Website: <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text)', fontWeight: 600 }}>{p.urlText ?? p.name}</a></span>}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
