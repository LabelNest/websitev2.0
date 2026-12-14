import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'

export const revalidate = 3600

const URL_AVLOKAN = 'https://avlokan.labelnest.in'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/briefings/avlokan', {
    title: 'Avlokan by NestLens: the first look at every funder, grant and competition',
    description: 'Avlokan is a directory of grants, competitions, incubators, accelerators and venture studios for startups, built on NestLens data. What it is, who it is for, how to use it, and what the name means.',
  })
}

const H2 = { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 22, fontWeight: 800, color: 'var(--text)', margin: '36px 0 10px', letterSpacing: '-.02em' } as const
const P = { fontSize: 16, color: 'var(--text2)', lineHeight: 1.75, margin: '0 0 12px' } as const

const FAQ = [
  { q: 'What is Avlokan?', a: 'Avlokan is a directory of funding opportunities for startups: grants, competitions, incubators, accelerators and venture studios, with pages for each. It is built on NestLens data and made by LabelNest India Private Limited.' },
  { q: 'What does Avlokan mean?', a: 'Avlokan (अवलोकन) is Sanskrit and Hindi for observation, a survey or an overview. It comes from the root lok, to look. In the product it means the first look at everything NestLens knows about funding.' },
  { q: 'Who is it for?', a: 'Founders looking for non-dilutive funding and programmes, incubators and programme managers tracking the field, and advisers who help startups find the right door.' },
  { q: 'Is it free?', a: 'Browsing the guides and the listing pages is free. Members who sign in see the stage, amount, deadline and apply link for each listing. Check the site for current plans.' },
  { q: 'How is it different from NestLens?', a: 'NestLens is the full intelligence platform for investors, funds and programmes. Avlokan is the easy first step: a focused view of grants, competitions and programmes, with a way to go deeper in NestLens and Atlas.' },
  { q: 'Where do the listings come from?', a: 'From official programme pages and public sources, recorded with the source and the date of each change. Always confirm the details on the official page before you apply.' },
]

export default function AvlokanBriefing() {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: 'Avlokan by NestLens: the first look at every funder, grant and competition', url: 'https://labelnest.in/briefings/avlokan', author: { '@type': 'Organization', name: 'LabelNest' }, about: { '@type': 'WebSite', name: 'Avlokan', url: URL_AVLOKAN } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ]
  return (
    <>
      {ld.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Briefings', path: '/briefings' }, { name: 'Avlokan', path: '/briefings/avlokan' }])) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '56px 24px 72px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>
            <Link href="/briefings" style={{ color: 'inherit' }}>Briefings</Link> · Product
          </div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(30px,4.6vw,46px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.06, color: 'var(--text)', marginBottom: 14 }}>
            Avlokan by NestLens: the first look at every funder, grant and competition
          </h1>
          <p style={{ ...P, fontSize: 18 }}>
            Most founders do not need a full intelligence platform on day one. They need to know what money and programmes exist, which are open and whether they fit. Avlokan is that first look. Most products build a sequel; we built a prequel. Avlokan is a micro product, the step before Atlas.
          </p>
          <p style={{ margin: '4px 0 0' }}>
            <a href={URL_AVLOKAN} style={{ display: 'inline-block', background: '#0F766E', color: '#fff', fontSize: 14, fontWeight: 600, padding: '11px 20px', borderRadius: 9 }}>Open Avlokan ↗</a>
          </p>

          <h2 style={H2}>What it is</h2>
          <p style={P}>A directory of funding opportunities for startups, with a page for each entry. As of 14 December 2026 the public directory has pages for more than 1,900 incubators, accelerators and venture studios, more than 430 grants and more than 75 competitions, plus 175 short guides by sector, place and stage. Counts change as records are added and checked.</p>
          <p style={P}>Signed-in members see the stage, amount, deadline and apply link for each entry, and can check whether their startup is likely, maybe or unlikely to fit.</p>

          <h2 style={H2}>Who it is for</h2>
          <ul style={{ ...P, paddingLeft: 22 }}>
            <li>Founders looking for grants, competitions and programmes that do not take equity.</li>
            <li>Incubators and programme managers tracking what else is on offer.</li>
            <li>Advisers who help startups find the right door.</li>
          </ul>

          <h2 style={H2}>How to use it</h2>
          <ol style={{ ...P, paddingLeft: 22 }}>
            <li>Start with a guide for your sector or city, or search the directory.</li>
            <li>Open an entry to see what it is and who runs it.</li>
            <li>Sign in to see the amount, deadline and apply link, then apply on the official page.</li>
            <li>Need more depth on funds, investors or programmes? Go on to NestLens and Atlas.</li>
          </ol>

          <h2 style={H2}>The name</h2>
          <p style={P}><b>Avlokan</b> (अवलोकन, said &ldquo;uh-VLOH-kun&rdquo;) is Sanskrit and Hindi for observation, a survey or an overview. It comes from the root <i>lok</i>, to look. NestLens is the instrument, Atlas is its deep view, and Avlokan is the first look through it.</p>

          <h2 style={H2}>Questions</h2>
          {FAQ.map(f => (
            <div key={f.q} style={{ marginBottom: 14 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', margin: '0 0 4px' }}>{f.q}</h3>
              <p style={{ ...P, margin: 0 }}>{f.a}</p>
            </div>
          ))}

          <p style={{ ...P, marginTop: 28, fontSize: 14 }}>Avlokan by NestLens · A LabelNest Product. Listings are provided as information; always confirm details on the official page before you apply.</p>
        </article>
      </main>
      <Footer />
    </>
  )
}
