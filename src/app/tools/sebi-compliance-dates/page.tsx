import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FundDates from '@/components/tools/FundDates'
import Surveys from '@/components/tools/Surveys'

export const metadata: Metadata = {
  title: 'SEBI AIF compliance calendar: free tool',
  description: 'Choose your AIF category and see which SEBI filings and fund dates fall due next. Free, no sign-up.',
  alternates: { canonical: '/tools/sebi-compliance-dates' },
}

export default function Page() {
  return (
    <>
      <Nav />
      <main className="ln-page">
        <section className="ln-sec" style={{ paddingTop: 56 }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow"><Link href="/tools/funds">Free tools for funds</Link></p>
            <h1 className="ln-h2">What is due for your AIF</h1>
            <p className="ln-lead">Choose your category. The dates update on this page. Nothing is sent or saved.</p>
            <FundDates />
            <Surveys audience="funds" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
