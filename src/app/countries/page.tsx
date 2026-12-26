import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'
import { getCountries } from '@/lib/markets'
import { fmt, isIndexable } from '@/lib/markets-shared'
import MarketStyle from './MarketStyle'

export const revalidate = 86400

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/countries', {
    title: 'Private markets by country',
    description: 'Funds, fund managers, investors and companies in each country covered by NestLens.',
  })
}

export default async function Markets() {
  const countries = (await getCountries()).filter((c) => isIndexable(c.organisations))
  return (
    <>
      <MarketStyle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Countries', path: '/countries' }])) }} />
      <Nav />
      <main className="ln-page">
        <section className="ln-sec mk" style={{ paddingTop: 48 }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow">Countries</p>
            <h1 className="ln-h1 mk-h1">Private markets by country</h1>
            <p className="ln-lead">{countries.length} countries, each with its funds, fund managers, investors and companies recorded on NestLens.</p>
            <div className="mk-list">
              {countries.map((c) => (
                <Link key={c.slug} href={`/countries/${c.slug}`}><span>{c.name}</span><span>{fmt(c.organisations)} organisations</span></Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
