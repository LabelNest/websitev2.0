import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import DemoLibrary from '@/components/demo/DemoLibrary'
import { CSS } from '@/components/demo/shared'
import { pageMetadata } from '@/lib/seo'
import { ALL_PLAYABLE, PRODUCTS } from '@/lib/demos'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/demo', {
    title: 'Demos and guides',
    description: 'Watch LabelNest and NestLens product demos and follow short how-to guides: Atlas, Ascent, Command, Orbit, Connect, Exchange and Sentinel.',
  })
}

export default function DemosPage() {
  return (
    <>
      <style>{CSS}</style>
      <Nav />
      <main className="ln-page">
        <section style={{ padding: '88px 0 36px' }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow ln-rise">Demos and guides</p>
            <h1 className="ln-h1 ln-rise" style={{ ['--d' as string]: '.1s' }}>See it working</h1>
            <p className="ln-lead ln-rise" style={{ ['--d' as string]: '.2s', maxWidth: '34em' }}>
              Pick a product to watch its demos and follow its guide. Each has its own link you can share.
            </p>
            <div className="dm-chips ln-rise" style={{ ['--d' as string]: '.3s', marginTop: 24 }}>
              {PRODUCTS.map((p) => <Link key={p.slug} className="dm-chip" href={`/demo/${p.slug}`}>{p.name}: {p.tagline}</Link>)}
            </div>
          </div>
        </section>
        <section style={{ padding: '24px 0 96px' }}>
          <div className="ln-wrap">
            <DemoLibrary videos={ALL_PLAYABLE()} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
