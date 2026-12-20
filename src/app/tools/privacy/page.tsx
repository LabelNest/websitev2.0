import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = { title: 'Privacy note for the free tools', description: 'What LabelNest collects when you take a free tool, what group senders can see, and how to delete your data.', alternates: { canonical: '/tools/privacy' } }

// Notice under India's Digital Personal Data Protection Act, 2023: what we collect, why, who sees it, how long, and how to ask for deletion.
// Drafted from the notice that went through legal review for the design preview. If the wording changes, have the legal contact re-check it before launch.
export default function ToolsPrivacy() {
  return (
    <>
      <Nav />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 48 }}><div className="ln-wrap" style={{ maxWidth: 760 }}>
        <p className="ln-small"><Link href="/tools" className="ln-tlink">Free tools</Link> / privacy</p>
        <h1 className="ln-h2" style={{ margin: '10px 0 16px' }}>Privacy note for the free tools</h1>
        <h2 className="ln-h3" style={{ fontSize: 22, margin: '24px 0 8px' }}>What we collect</h2>
        <p>Your answers to the questions. Nothing else is required. To see your full report you give your email (and, optionally, your name), and we store them. If you take a test from a group link and tick the box to show your name, we store the name and organisation you type.</p>
        <h2 className="ln-h3" style={{ fontSize: 22, margin: '24px 0 8px' }}>Why we collect it</h2>
        <p>To show your result; to email you the report and up to three follow-up emails (one and two days later, and an offer on day five) only if you gave an email; to show a group sender combined results; and, unless you untick the benchmark box (it is ticked by default), to include your answers, anonymised and in aggregate, in LabelNest benchmark reports. We use it for nothing else.</p>
        <h2 className="ln-h3" style={{ fontSize: 22, margin: '24px 0 8px' }}>Who can see it</h2>
        <p>Your result page is reachable only through its private link. A group sender sees group totals only after at least three people have responded. They see your total and area scores, never your answers, and your name and organisation only if you ticked the box for that group. They never see your email.</p>
        <p>Someone who creates a group gives us their name, role, organisation, work email and related details. We store these to run the group, to verify who is creating it, and, only if they ticked the separate box, to contact them about our products.</p>
        <h2 className="ln-h3" style={{ fontSize: 22, margin: '24px 0 8px' }}>Your choices and rights</h2>
        <p>You can unsubscribe from any email with one click, withdraw consent for benchmark use or product contact, and ask us to delete your results and email at any time at <Link href="/tools/delete" className="ln-tlink">labelnest.in/tools/delete</Link>. We confirm by email, then delete your results and email and stop all follow-ups. You can also write to us through the <Link href="/contact" className="ln-tlink">contact page</Link>.</p>
        <h2 className="ln-h3" style={{ fontSize: 22, margin: '24px 0 8px' }}>How long we keep it</h2>
        <p>Results are kept until you ask us to delete them. Aggregate benchmark figures do not identify anyone and may be kept.</p>
        <h2 className="ln-h3" style={{ fontSize: 22, margin: '24px 0 8px' }}>Not an official assessment</h2>
        <p>Our incubator and state tools are not official assessments by the Atal Innovation Mission, NITI Aayog or any other government body, and LabelNest is not affiliated with them.</p>
        <p className="ln-small" style={{ marginTop: 24 }}>See also the <Link href="/legal" className="ln-tlink">LabelNest legal documents</Link>.</p>
      </div></section></main>
      <Footer />
    </>
  )
}
