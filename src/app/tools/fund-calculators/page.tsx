import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FundCalculators from '@/components/tools/FundCalculators'
import Surveys from '@/components/tools/Surveys'

export const metadata: Metadata = {
  title: 'Fund calculators: TVPI, carry waterfall, capital call',
  description: 'Free calculators for fund managers: DPI and TVPI, carry waterfall, capital call share and CSCRF tier. No sign-up.',
  alternates: { canonical: '/tools/fund-calculators' },
}

export default function Page() {
  return (
    <>
      <Nav />
      <main className="ln-page">
        <section className="ln-sec" style={{ paddingTop: 56 }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow"><Link href="/tools/funds">Free tools for funds</Link></p>
            <h1 className="ln-h2">Calculators for fund managers</h1>
            <p className="ln-lead">Fund multiples, carry, capital calls and your cyber resilience tier.</p>
            <FundCalculators />
            <Surveys audience="funds" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
