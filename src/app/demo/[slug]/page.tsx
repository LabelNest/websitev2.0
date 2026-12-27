import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CopyLink from '@/components/CopyLink'
import ProductDemo from '@/components/demo/ProductDemo'
import { CSS } from '@/components/demo/shared'
import { pageMetadata } from '@/lib/seo'
import { DEMO_DATE, PRODUCTS, SITE_URL, demoUrl, getProduct, playable, videosFor } from '@/lib/demos'
import { GUIDES } from '@/lib/guides'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return { title: 'Demo' }
  const title = `${p.name} demo and guide`
  const base = await pageMetadata(`/demo/${slug}`, { title, description: p.blurb })
  const first = playable(videosFor(slug)[0])
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'video.other', images: [{ url: first.poster, width: 1280, height: 720 }], videos: [{ url: first.src, type: 'video/mp4' }] },
    twitter: { ...base.twitter, images: [first.poster] },
  }
}

export default async function ProductDemoPage({ params }: Props) {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) notFound()
  const videos = videosFor(slug).map(playable)
  // One video from each related product, then their others, so "People also watch" is varied.
  const related = p.related.map((r) => videosFor(r).map(playable))
  const others = [...related.map((list) => list[0]), ...related.flatMap((list) => list.slice(1))]

  const schema = videos.map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.summary,
    uploadDate: DEMO_DATE,
    duration: `PT${Math.floor(v.seconds / 60)}M${v.seconds % 60}S`,
    contentUrl: v.src,
    thumbnailUrl: v.poster,
    publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', logo: { '@type': 'ImageObject', url: `${SITE_URL}/og-default.png` } },
  }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <style>{CSS}</style>
      <Nav />
      <main className="ln-page">
        <section style={{ padding: '80px 0 28px' }}>
          <div className="ln-wrap">
            <Link href="/demo" className="ln-tlink">All demos</Link>
            <p className="ln-eyebrow" style={{ marginTop: 22 }}>{p.tagline}</p>
            <h1 className="ln-h1">{p.name}</h1>
            <p className="ln-lead" style={{ maxWidth: '34em' }}>{p.blurb}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 22, alignItems: 'center' }}>
              <Link className="ln-btn" href="/contact">Book a walkthrough</Link>
              <Link className="ln-btn line" href={p.href}>About {p.name}</Link>
              <CopyLink text={demoUrl(p.slug)} label="Copy page link" copiedLabel="Link copied" variant="ghost" />
            </div>
          </div>
        </section>
        <section style={{ padding: '16px 0 96px' }}>
          <div className="ln-wrap">
            <ProductDemo product={p.slug} videos={videos} others={others} tasks={GUIDES[p.slug] ?? []} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
