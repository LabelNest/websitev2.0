import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { TOOL_BY_ID } from '@/lib/tools/configs'
import TestClient from '@/components/tools/TestClient'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return Object.keys(TOOL_BY_ID).map((slug) => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return { title: TOOL_BY_ID[slug]?.title ?? 'Test', robots: { index: false, follow: false }, alternates: { canonical: `/tools/${slug}` } }
}

export default async function TestPage({ params }: Props) {
  const { slug } = await params
  const t = TOOL_BY_ID[slug]
  if (!t) notFound()
  return (
    <>
      <Nav />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 40 }}><div className="ln-wrap" style={{ maxWidth: 760 }}>
        <Suspense fallback={<p className="ln-small">Loading your test...</p>}><TestClient tool={{ id: t.id, title: t.title, areas: t.areas.map((a) => ({ name: a.name, why: a.why, questions: a.questions })) }} /></Suspense>
      </div></section></main>
      <Footer />
    </>
  )
}
