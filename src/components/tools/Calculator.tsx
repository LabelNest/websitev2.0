'use client'
import Link from 'next/link'
import { useState } from 'react'
import { calcCost } from '@/lib/tools/engine'
import { CALCULATOR } from '@/lib/tools/configs'
import { track, withUtmClient } from './track'

const FIELDS: Array<[keyof Inputs, string]> = [
  ['startups', 'Startups in your centre'],
  ['staff', 'Staff who update records'],
  ['hoursPerWeek', 'Hours per week spent updating and chasing (all staff together)'],
  ['reportsPerYear', 'Funder or board reports a year'],
  ['hoursPerReport', 'Hours per report'],
  ['ratePerHour', 'Cost per staff hour (Rs)'],
]
interface Inputs { startups: number; staff: number; hoursPerWeek: number; reportsPerYear: number; hoursPerReport: number; ratePerHour: number }
const L = (n: number) => Math.round(n).toLocaleString('en-IN')

export default function Calculator() {
  const [v, setV] = useState<Inputs>({ startups: 40, staff: 3, hoursPerWeek: 12, reportsPerYear: 6, hoursPerReport: 30, ratePerHour: 400 })
  const r = calcCost(v)
  return (
    <div className="tl-split" style={{ marginTop: 20 }}>
      <div className="tl-card">
        {FIELDS.map(([k, label]) => (
          <div key={k}><label className="f" htmlFor={`c-${k}`}>{label}</label>
            <input id={`c-${k}`} type="number" inputMode="numeric" min={0} value={Number.isFinite(v[k]) ? v[k] : 0} onChange={(e) => setV({ ...v, [k]: Math.max(0, Number(e.target.value) || 0) })} /></div>
        ))}
      </div>
      <div className="ln-night" style={{ padding: 24 }}>
        <p className="ln-eyebrow">Your result</p>
        <h2 className="ln-h3" aria-live="polite">Your spreadsheet costs you {L(r.hours)} hours and Rs {L(r.cost)} a year.</h2>
        <p style={{ fontSize: 14, marginTop: 12 }}>Working:<br />({v.hoursPerWeek} hrs a week x 52) = {L(r.updating)} hrs<br />+ ({v.reportsPerYear} reports x {v.hoursPerReport} hrs) = {L(r.reporting)} hrs<br />= {L(r.hours)} hrs x Rs {L(v.ratePerHour)} = <b>Rs {L(r.cost)}</b></p>
        <p style={{ marginTop: 14 }}>Orbit keeps the record once, so reports build from it and the weekly chasing stops.</p>
        <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
          <a className="ln-btn light" href={withUtmClient('https://orbit.labelnest.in', CALCULATOR.id)} onClick={() => track('cta_clicked', { toolId: CALCULATOR.id })}>{CALCULATOR.cta.primary}</a>
          <Link className="ln-btn lightline" href="/contact" onClick={() => track('cta_clicked', { toolId: CALCULATOR.id })}>{CALCULATOR.cta.secondary}</Link>
        </div>
        <p className="ln-small" style={{ marginTop: 12 }}>This tool is not scored. Nothing is saved.</p>
      </div>
    </div>
  )
}
