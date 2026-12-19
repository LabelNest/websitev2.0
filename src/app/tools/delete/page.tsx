import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import EmailRequestForm from '@/components/tools/EmailRequestForm'

export const metadata: Metadata = { title: 'Delete my data', robots: { index: false, follow: true }, alternates: { canonical: '/tools/delete' } }
type Props = { searchParams: Promise<{ done?: string; unsubscribed?: string }> }

export default async function DeletePage({ searchParams }: Props) {
  const sp = await searchParams
  return (
    <>
      <Nav />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 48 }}><div className="ln-wrap" style={{ maxWidth: 600 }}>
        {sp.unsubscribed && <p className="tl-ok">You are unsubscribed. We will not send any more follow-up emails. Your result stays available.</p>}
        {sp.done === '1' && <p className="tl-ok">Done. Your results and email have been deleted.</p>}
        {sp.done === '0' && <p className="tl-err">That link has expired or was already used. You can ask again below.</p>}
        <div className="tl-card">
          <h1 className="ln-h2" style={{ fontSize: 34 }}>Delete my results and email</h1>
          <p>Enter the email you gave us. We send a confirmation link there, so nobody can delete your data but you. After you confirm, we remove your results and email, and stop all follow-ups.</p>
          <EmailRequestForm endpoint="/api/tools/delete" button="Send the confirmation link" doneText="If we hold data under that address, a confirmation link is on its way. Open it to finish." />
          <p className="ln-small">See our <Link href="/tools/privacy" className="ln-tlink">privacy note</Link>.</p>
        </div>
      </div></section></main>
      <Footer />
    </>
  )
}
