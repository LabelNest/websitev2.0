import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'
import { getCountries, getMarket, type Count, type Market } from '@/lib/markets'
import { countryDescription, countryTitle, fmt, inSentence, isIndexable } from '@/lib/markets-shared'
import MarketStyle from '../MarketStyle'

export const revalidate = 86400

type Props = { params: Promise<{ country: string }> }

// Indexed countries are built ahead of time and refreshed daily; the rest are built on first visit and then cached.
export async function generateStaticParams() {
  return (await getCountries()).filter((c) => isIndexable(c.organisations)).map((c) => ({ country: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = await getMarket((await params).country)
  if (!m) return {}
  const meta = await pageMetadata(`/countries/${m.slug}`, {
    title: countryTitle(m.name),
    description: countryDescription(m),
  })
  // The share image is opengraph-image.tsx in this folder; show it large.
  const card: Metadata = { ...meta, twitter: { ...meta.twitter, card: 'summary_large_image' } }
  return isIndexable(m.organisations) ? card : { ...card, robots: { index: false, follow: true } }
}

function Bars({ title, note, rows }: { title: string; note: string; rows: Count[] }) {
  if (rows.length === 0) return null
  const max = Math.max(...rows.map((r) => r.n))
  return (
    <section className="mk-card">
      <h2>{title}</h2>
      <p className="mk-note">{note}</p>
      {rows.map((r) => (
        <div className="mk-bar" key={r.label}>
          <span>{r.label}</span>
          <span className="mk-track"><i style={{ width: `${Math.max(1, Math.round((r.n / max) * 100))}%` }} /></span>
          <strong>{fmt(r.n)}</strong>
        </div>
      ))}
    </section>
  )
}

function faqs(m: Market): { q: string; a: string }[] {
  const place = inSentence(m.name)
  const out = [{ q: `How many investment funds are there in ${place}?`, a: `NestLens has ${fmt(m.funds)} funds on file for ${place}.` }]
  const city = [...m.cities].sort((a, b) => b.managers - a.managers)[0]
  if (city && city.managers > 0) out.push({ q: `Which city in ${place} has the most venture capital and private equity firms?`, a: `${city.city} has the most fund managers on file (${fmt(city.managers)}). The count includes all types of fund manager.` })
  if (m.sebi.length) out.push({ q: 'How many SEBI Category II AIFs are there?', a: `${m.sebi.map((c) => `${c.label}: ${fmt(c.n)}`).join(', ')} funds with a SEBI AIF registration are on file.` })
  if (m.gift.length) out.push({ q: 'How many funds are in GIFT City?', a: `${fmt(m.gift.reduce((s, c) => s + c.n, 0))} funds registered with IFSCA are on file, by category: ${m.gift.map((c) => `${c.label} ${fmt(c.n)}`).join(', ')}.` })
  const year = [...m.vintages].sort((a, b) => b.n - a.n)[0]
  if (year) out.push({ q: `Which vintage year has the most funds in ${place}?`, a: `${year.label}, with ${fmt(year.n)} funds on file.` })
  return out
}

export default async function CountryMarket({ params }: Props) {
  const m = await getMarket((await params).country)
  if (!m) notFound()
  const place = inSentence(m.name)
  const questions = faqs(m)
  const atlas = `https://nestlens.labelnest.in/intelligence/investment-funds?country=${encodeURIComponent(m.name)}`
  const totals: Count[] = [
    { label: 'Investment funds', n: m.funds },
    { label: 'Fund managers (Capital Managers)', n: m.managers },
    { label: 'Investors in funds (Capital Providers)', n: m.providers },
    { label: 'Companies (Capital Seekers)', n: m.companies },
    { label: 'Service partners', n: m.partners },
    { label: 'Incubators and accelerators', n: m.builders },
  ].filter((t) => t.n > 0)
  const jsonLd = [
    breadcrumbSchema([{ name: 'Countries', path: '/countries' }, { name: m.name, path: `/countries/${m.slug}` }]),
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: `${m.name} private markets`,
      description: `Counts of funds, fund managers, investors and companies in ${place} recorded on NestLens.`,
      url: `https://labelnest.in/countries/${m.slug}`,
      dateModified: m.latest,
      spatialCoverage: m.name,
      creator: { '@type': 'Organization', name: 'LabelNest', url: 'https://labelnest.in' },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: questions.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ]

  return (
    <>
      <MarketStyle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Nav />
      <main className="ln-page">
        <section className="ln-sec mk" style={{ paddingTop: 48 }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow"><Link href="/countries">Countries</Link> / {m.name}</p>
            <h1 className="ln-h1 mk-h1">{m.name} private markets</h1>
            <p className="ln-lead">
              NestLens tracks {fmt(m.funds)} investment funds, {fmt(m.managers)} venture capital, private equity and other fund managers, {fmt(m.providers)} investors in funds and {fmt(m.companies)} startups and companies in {place}.
            </p>
            <p className="mk-note">Latest record added: {m.latest}</p>
            <div className="mk-actions">
              <a className="ln-btn" href={atlas}>Explore {m.name} on NestLens</a>
              <a className="ln-btn line" href="#method">How we count</a>
            </div>

            <h2 className="mk-group">Headquartered in {place}</h2>
            <p className="mk-note">Organisations whose head office is in {place}, and funds recorded for {place}. These are the totals.</p>
            <div className="mk-totals">
              {totals.map((t) => <div key={t.label}><b>{fmt(t.n)}</b><span>{t.label}</span></div>)}
            </div>

            {m.cities.length > 0 && (
              <section className="mk-card">
                <h2>Fund managers and companies by city</h2>
                <div className="mk-scroll">
                  <table>
                    <thead><tr><th>City</th><th>All organisations</th><th>Fund managers</th><th>Companies</th></tr></thead>
                    <tbody>
                      {m.cities.map((c) => <tr key={c.city}><th>{c.city}</th><td>{fmt(c.total)}</td><td>{fmt(c.managers)}</td><td>{fmt(c.companies)}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {m.topManagers.length >= 5 && (
              <section className="mk-card">
                <h2>{m.topManagerCity} fund managers with the most {m.name} funds on file</h2>
                <p className="mk-note">Ranked by number of funds, not by assets.</p>
                {m.topManagers.map((t) => <div className="mk-row" key={t.label}><span>{t.label}</span><strong>{fmt(t.n)}</strong></div>)}
              </section>
            )}

            <div className="mk-grid">
              <Bars title="SEBI funds by AIF category" note="Funds with a SEBI alternative investment fund registration." rows={m.sebi} />
              <Bars title="GIFT City funds by category" note="Funds registered with IFSCA at GIFT City, counted separately from SEBI." rows={m.gift} />
              <Bars title="Funds by type" note={`What each fund invests in. ${fmt(m.funds - m.untypedFunds)} funds are classified; ${fmt(m.untypedFunds)} are not yet.`} rows={m.fundTypes} />
              <Bars title="Company sectors" note="A company can sit in more than one sector." rows={m.sectors} />
              <Bars title="Funds by vintage year" note={`Funds with a vintage year on file. ${new Date().getFullYear()} is not finished.`} rows={m.vintages} />
              <Bars title="Activity, last 12 months" note="Events recorded for managers and companies here." rows={m.events} />
              <Bars title="Investors in funds" note="By type, where the type is on file." rows={m.providerTypes} />
            </div>

            {m.abroad.length > 0 && (
              <section className="mk-card">
                <h2>Operating in {place} from abroad</h2>
                <p className="mk-note">
                  Firms with a head office in another country for which we hold a sourced office, location or regulator licence in {place}. Not counted in the totals above. {fmt(m.abroad.length)} on file.
                </p>
                <div className="mk-scroll mk-tall">
                  <table>
                    <thead><tr><th>Firm</th><th>Home country</th></tr></thead>
                    <tbody>
                      {m.abroad.map((f) => <tr key={f.name}><th>{f.name}</th><td>{f.home}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <section className="mk-card">
              <h2>Common questions</h2>
              {questions.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
            </section>

            <section id="method" className="mk-method">
              <p>
                Counts cover records published on NestLens with {m.name} as headquarters or fund country. They describe NestLens coverage, not the whole market. Records still being classified are left out of the breakdowns.
                Sources: {m.sebi.length || m.gift.length ? 'SEBI and IFSCA registrations and ' : ''}NestLens research. Information only, not investment advice.
              </p>
              <p><Link href="/countries">See other countries</Link></p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
