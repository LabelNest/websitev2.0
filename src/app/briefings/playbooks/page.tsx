import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'
import { AREAS, PLAYBOOKS, CHECKED_LABEL } from '@/lib/playbooks'
import { toolHref, toolsIndexHref } from '@/lib/founderTools'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/briefings/playbooks', {
    title: 'Prompt playbooks: do it from your AI assistant',
    description: 'Short guides to finding funds, tracking grants, running your incubator and managing your fund or startup from Claude, ChatGPT, Gemini or Cursor, using the NestLens connector.',
  })
}

export default function PlaybooksHub() {
  const ld = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Prompt playbooks', url: 'https://labelnest.in/briefings/playbooks',
    hasPart: PLAYBOOKS.map(p => ({ '@type': 'Article', headline: p.h1, url: `https://labelnest.in/briefings/playbooks/${p.slug}` })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Briefings', path: '/briefings' }, { name: 'Prompt playbooks', path: '/briefings/playbooks' }])) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <section style={{ maxWidth: 920, margin: '0 auto', padding: '56px 24px 24px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>
            <Link href="/briefings" style={{ color: 'inherit' }}>Briefings</Link> · Playbooks
          </div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(30px,4.6vw,48px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.05, color: 'var(--text)', marginBottom: 14 }}>
            Prompt playbooks
          </h1>
          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 680 }}>
            Short guides to doing one task from your AI assistant. Each shows the prompt to type, what comes back and how to set it up. They use the NestLens connector, which works with assistants that support MCP, such as Claude, ChatGPT, Gemini and Cursor. Where a guide shows results, they are real, from {CHECKED_LABEL}.
          </p>
        </section>
        <section style={{ maxWidth: 920, margin: '0 auto', padding: '0 24px 8px' }}>
          <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.7, margin: '0 0 18px' }}>
            Raising money? Try the <a href={toolsIndexHref('playbooks-hub')} style={{ color: '#0F766E', fontWeight: 600 }}>free founder tools</a>: your <a href={toolHref('score', 'playbooks-hub')} style={{ color: '#0F766E' }}>investor readiness score</a>, the <a href={toolHref('deck', 'playbooks-hub')} style={{ color: '#0F766E' }}>pitch deck analyzer</a>, <a href={toolHref('fit', 'playbooks-hub')} style={{ color: '#0F766E' }}>founder market fit</a> and <a href={toolHref('pmf', 'playbooks-hub')} style={{ color: '#0F766E' }}>product market fit</a>.
          </p>
        </section>
        <section style={{ maxWidth: 920, margin: '0 auto', padding: '0 24px' }}>
          <Link href="/briefings/playbooks/fundraising-support" style={{ display: 'block', background: 'var(--surface)', border: '1px solid rgba(14,27,46,.12)', borderRadius: 14, padding: '16px 18px', textDecoration: 'none' }}>
            <span style={{ display: 'block', fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 4 }}>Guide</span>
            <span style={{ display: 'block', fontWeight: 800, fontSize: 17, color: 'var(--text)' }}>How LabelNest and NestLens support fundraising</span>
            <span style={{ display: 'block', fontSize: 13.5, color: 'var(--text2)', marginTop: 2 }}>Warm introductions, investors, angels, grants and the data room. They never invest and never broker.</span>
          </Link>
        </section>
        <section style={{ maxWidth: 920, margin: '0 auto', padding: '8px 24px 72px' }}>
          {AREAS.map(area => {
            const items = PLAYBOOKS.filter(p => p.area === area)
            if (!items.length) return null
            return (
              <div key={area} style={{ marginTop: 34 }}>
                <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 10 }}>{area}</h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
                  {items.map(p => (
                    <li key={p.slug}>
                      <Link href={`/briefings/playbooks/${p.slug}`} style={{ display: 'block', background: 'var(--surface)', border: '1px solid rgba(14,27,46,.08)', borderRadius: 12, padding: '12px 16px', textDecoration: 'none' }}>
                        <span style={{ display: 'block', fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{p.h1}</span>
                        <span style={{ display: 'block', fontSize: 13, color: 'var(--text2)', marginTop: 2 }}>{p.who}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </section>
      </main>
      <Footer />
    </>
  )
}
