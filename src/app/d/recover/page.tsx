import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ToolsStyle from '@/components/tools/ToolsStyle'
import EmailRequestForm from '@/components/tools/EmailRequestForm'

export const metadata: Metadata = { title: 'Get a fresh dashboard link', robots: { index: false, follow: false } }

export default function RecoverPage() {
  return (
    <div className="tlx"><ToolsStyle /><Nav />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 48 }}><div className="ln-wrap" style={{ maxWidth: 560 }}>
        <div className="tl-card">
          <h1 className="ln-h2" style={{ fontSize: 34 }}>Get a fresh dashboard link</h1>
          <p>Enter the email you used to create the group. If it matches a confirmed group, we send a fresh private link there. The old link stops working. We show the same message either way.</p>
          <EmailRequestForm endpoint="/api/tools/groups/recover" button="Send me a fresh link" doneText="If that address created a group, a fresh link is on its way. Check your inbox." />
        </div>
      </div></section></main>
      <Footer />
    </div>
  )
}
