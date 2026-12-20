import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import GroupForm from '@/components/tools/GroupForm'
import { TOOLS } from '@/lib/tools/configs'
import { EXTERNAL_TOOLS } from '@/lib/tools/external'

export const metadata: Metadata = { title: 'Create a group link', description: 'Send one link to many people and see how your centres, startups or portfolio companies score together.', robots: { index: false, follow: true }, alternates: { canonical: '/tools/groups/new' } }

export default function NewGroupPage() {
  return (
    <>
      <Nav />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 40 }}><div className="ln-wrap">
        <p className="ln-small"><Link href="/tools" className="ln-tlink">Free tools</Link> / create a group link</p>
        <Suspense fallback={null}><GroupForm tools={[...TOOLS.map((t) => ({ id: t.id, title: t.title })), ...Object.values(EXTERNAL_TOOLS).map((t) => ({ id: t.id, title: t.title }))]} /></Suspense>
      </div></section></main>
      <Footer />
    </>
  )
}
