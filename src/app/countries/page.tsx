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
  const meta = await pageMetadata('/countries', {
    title: 'Private markets by country: funds and investors',
    description: 'Investment funds, fund managers, investors and companies tracked by NestLens, country by country, with city, fund type and year breakdowns.',
  })
  // The share image is opengraph-image.tsx in this folder; show it large.
  return { ...meta, twitter: { ...meta.twitter, card: 'summary_large_image' } }
}

export default async function Markets() {
  const countries = (await getCountries()).filter((c) => isIndexable(c.organisations))
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Private markets by country',
    numberOfItems: countries.length,
    itemListElement: countries.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `https://labelnest.in/countries/${c.slug}` })),
  }
  return (
    <>
      <MarketStyle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Countries', path: '/countries' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, '\\u003c') }} />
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
