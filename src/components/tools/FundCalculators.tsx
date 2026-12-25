'use client'
import Link from 'next/link'
import { useState } from 'react'
import { capitalCall, cscrfTier, multiples, waterfall } from '@/lib/tools/fund'

const n = (v: number) => v.toLocaleString('en-IN', { maximumFractionDigits: 2 })

function Field({ id, label, value, set }: { id: string; label: string; value: number; set: (v: number) => void }) {
  return (<><label className="f" htmlFor={id}>{label}</label>
    <input id={id} type="number" inputMode="decimal" min={0} value={value} onChange={(e) => set(Math.max(0, Number(e.target.value) || 0))} /></>)
}

export default function FundCalculators() {
  const [paid, setPaid] = useState(100)
  const [dist, setDist] = useState(20)
  const [nav, setNav] = useState(130)
  const [total, setTotal] = useState(250)
  const [hurdle, setHurdle] = useState(8)
  const [years, setYears] = useState(7)
  const [carry, setCarry] = useState(20)
  const [call, setCall] = useState(10)
  const [commit, setCommit] = useState(5)
  const [size, setSize] = useState(100)
  const [corpus, setCorpus] = useState(500)
  const m = multiples(paid, dist, nav)
  const w = waterfall(paid, total, hurdle, years, carry)
  const c = capitalCall(call, commit, size)
  return (
    <>
      <p className="tl-meta" style={{ marginTop: 20 }}>Use any one currency and unit. Nothing is saved or sent.</p>
      <div className="tl-grid">
        <div className="tl-card"><h3>Fund multiples</h3>
          <Field id="m-paid" label="Paid in by investors" value={paid} set={setPaid} />
          <Field id="m-dist" label="Distributed to investors" value={dist} set={setDist} />
          <Field id="m-nav" label="Current NAV" value={nav} set={setNav} />
          <p aria-live="polite"><b>{m ? `DPI ${m.dpi.toFixed(2)}x · RVPI ${m.rvpi.toFixed(2)}x · TVPI ${m.tvpi.toFixed(2)}x` : 'Enter the amount paid in.'}</b></p>
        </div>
        <div className="tl-card"><h3>Carry waterfall</h3>
          <p className="tl-meta">Whole-fund, full catch-up. Uses the paid-in amount from Fund multiples and treats it as paid at the start.</p>
          <Field id="w-total" label="Total to be distributed" value={total} set={setTotal} />
          <Field id="w-hurdle" label="Hurdle, % a year" value={hurdle} set={setHurdle} />
          <Field id="w-years" label="Years" value={years} set={setYears} />
          <Field id="w-carry" label="Carry, %" value={carry} set={setCarry} />
          <p aria-live="polite"><b>Investors {n(w.lp)} · Manager carry {n(w.gp)}</b></p>
          <p className="tl-meta">Capital back {n(w.capital)} · Preferred return {n(w.pref)} · Catch-up {n(w.catchUp)}</p>
        </div>
        <div className="tl-card"><h3>Capital call share</h3>
          <Field id="k-call" label="Amount being called" value={call} set={setCall} />
          <Field id="k-commit" label="This investor's commitment" value={commit} set={setCommit} />
          <Field id="k-size" label="Total commitments" value={size} set={setSize} />
          <p aria-live="polite"><b>{c ? `Due from this investor: ${n(c.due)} (${(c.share * 100).toFixed(2)}%)` : 'The commitment cannot exceed total commitments.'}</b></p>
        </div>
        <div className="tl-card"><h3>Cyber resilience tier (CSCRF)</h3>
          <Field id="t-corpus" label="Total corpus of all your AIF and VCF schemes, ₹ crore" value={corpus} set={setCorpus} />
          <p aria-live="polite"><b>{cscrfTier(corpus)} tier</b></p>
          <p className="tl-meta">SEBI circular of 30 April 2025. Other SEBI registrations can put you in a higher tier.</p>
        </div>
      </div>
      <p style={{ marginTop: 24 }}>NestLens Command keeps capital accounts, waterfall and LP reports on the same records. <Link href="/contact">Book a 20-minute walkthrough</Link>.</p>
    </>
  )
}
