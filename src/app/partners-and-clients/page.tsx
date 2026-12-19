import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'
import { CLIENTS } from '@/lib/clients'
import { LISTED_PARTNERS, PARTNER_GROUPS } from '@/lib/partners'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/partners-and-clients', {
    title: 'Partners and clients',
    description: 'The partners LabelNest builds with and the clients who use it, and how to become a partner or work with us.',
  })
}

const eyebrow = { font: '600 12px var(--font-sans),sans-serif', letterSpacing: '.14em', textTransform: 'uppercase' as const, color: 'var(--pink)', margin: '0 0 12px' }
const h2 = { fontFamily: 'var(--font-serif),Georgia,serif', fontSize: 'clamp(28px,3.4vw,40px)', lineHeight: 1.1, letterSpacing: '-.01em', color: 'var(--text)', margin: '0 0 8px', fontWeight: 400 }
const card = { display: 'block', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 22, textDecoration: 'none', color: 'inherit', height: '100%' }

export default function PartnersAndClientsPage() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section style={{ padding: '72px 28px 40px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <p style={eyebrow}>Partners and clients</p>
            <h1 style={{ ...h2, fontSize: 'clamp(34px,5vw,56px)', margin: '0 0 18px' }}>Trusted by the teams we build with</h1>
            <p style={{ fontSize: 18, lineHeight: 1.55, color: 'var(--text2)', maxWidth: 640, margin: '0 0 28px' }}>
              The partners who grow with LabelNest, and the clients who run on it.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/partners#register" className="nv-cta" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 22px', background: 'var(--text)', color: 'var(--bg)', font: '600 14px var(--font-sans),sans-serif', textDecoration: 'none', borderRadius: 2 }}>Become a partner</Link>
              <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 22px', border: '1px solid var(--text)', color: 'var(--text)', font: '600 14px var(--font-sans),sans-serif', textDecoration: 'none', borderRadius: 2 }}>Work with us</Link>
            </div>
          </div>
        </section>

        <section style={{ padding: '24px 28px 48px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <p style={eyebrow}>Our partners</p>
            {LISTED_PARTNERS.length === 0 && (
              <p style={{ fontSize: 16, color: 'var(--text2)', margin: 0 }}>
                We are announcing our partners as they agree to be named. <Link href="/announcements" style={{ color: 'inherit' }}>See announcements</Link>.
              </p>
            )}
            {PARTNER_GROUPS.map((g) => {
              const list = LISTED_PARTNERS.filter((p) => p.group === g.key)
              if (list.length === 0) return null
              return (
                <div key={g.key} style={{ marginTop: 32 }}>
                  <h2 style={h2}>{g.title}</h2>
                  <p style={{ fontSize: 15, color: 'var(--text3)', margin: '0 0 18px' }}>{g.text}</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 16 }}>
                    {list.map((p) => (
                      <div key={p.slug} style={card}>
                      <Link href={`/partners-and-clients/${p.slug}`} style={{ color: 'inherit', textDecoration: 'none', display: 'block' }}>
                        {p.logo && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.logo} alt={`${p.name} logo`} style={{ maxWidth: '100%', maxHeight: 48, objectFit: 'contain', display: 'block', marginBottom: 14 }} />
                        )}
                        <div style={{ fontFamily: 'var(--font-serif),Georgia,serif', fontSize: 22, color: 'var(--text)' }}>{p.name}</div>
                        <div style={{ fontSize: 14.5, color: 'var(--text2)', lineHeight: 1.45, marginTop: 6 }}>{p.summary}</div>
                        {p.announcementSlug && <div style={{ fontSize: 13, color: 'var(--pink)', fontWeight: 600, marginTop: 10 }}>Read the announcement</div>}
                      </Link>
                      {p.url && <div style={{ fontSize: 13.5, marginTop: 12 }}>Website: <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text)', fontWeight: 600 }}>{p.urlText ?? p.name}</a></div>}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {CLIENTS.length > 0 && (
          <section style={{ padding: '24px 28px 80px' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
              <p style={eyebrow}>Our clients</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 16 }}>
                {CLIENTS.map((c) => {
                  const inner = (
                    <div style={{ ...card, textAlign: 'center' }}>
                      {c.logo && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.logo} alt={c.name} style={{ maxWidth: '100%', maxHeight: 56, objectFit: 'contain', margin: '0 auto 12px', display: 'block' }} />
                      )}
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{c.name}</div>
                      {c.note && <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{c.note}</div>}
                    </div>
                  )
                  return c.url
                    ? <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{inner}</a>
                    : <div key={c.name}>{inner}</div>
                })}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
