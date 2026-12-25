'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { sebiDates, type AifCategory } from '@/lib/tools/fund'

const day = (s: string) => new Date(`${s}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default function FundDates() {
  const [category, setCategory] = useState<AifCategory>('II')
  const [openEnded, setOpenEnded] = useState(false)
  const [firstClose, setFirstClose] = useState('')
  const [span, setSpan] = useState(90)
  // Today is only known in the browser; rendering it on the server would cache the build date.
  const [today, setToday] = useState('')
  useEffect(() => { const n = new Date(); setToday(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())).toISOString().slice(0, 10)) }, [])
  const to = today ? new Date(Date.parse(`${today}T00:00:00Z`) + span * 86_400_000).toISOString().slice(0, 10) : ''
  const list = today ? sebiDates({ category, openEnded, firstClose: firstClose || null }, today, to) : []
  return (
    <div className="tl-split" style={{ marginTop: 20 }}>
      <div className="tl-card">
        <p aria-live="polite"><b>{list.length} dated duties in the next {span} days.</b></p>
        {list.map((d) => (
          <div className="tl-q" key={d.title}><b>{day(d.due)}</b> · {d.title}<p className="tl-meta">{d.note}</p></div>
        ))}
        <p className="tl-meta">Event-driven duties are not listed. Holiday adjustments are not covered. Confirm each date with the circular or your counsel.</p>
      </div>
      <div>
        <div className="tl-card">
          <label className="f" htmlFor="fd-cat">AIF category</label>
          <select id="fd-cat" value={category} onChange={(e) => setCategory(e.target.value as AifCategory)}><option>I</option><option>II</option><option>III</option></select>
          {category === 'III' && (
            <><label className="f" htmlFor="fd-open">Structure</label>
              <select id="fd-open" value={openEnded ? '1' : '0'} onChange={(e) => setOpenEnded(e.target.value === '1')}><option value="0">Close-ended</option><option value="1">Open-ended</option></select></>
          )}
          <label className="f" htmlFor="fd-close">First close date <small>(optional)</small></label>
          <input id="fd-close" type="text" placeholder="YYYY-MM-DD" value={firstClose} onChange={(e) => setFirstClose(/^\d{0,4}(-\d{0,2}){0,2}$/.test(e.target.value) ? e.target.value : firstClose)} />
          <label className="f" htmlFor="fd-span">Look ahead</label>
          <select id="fd-span" value={span} onChange={(e) => setSpan(Number(e.target.value))}><option value={90}>90 days</option><option value={180}>180 days</option><option value={365}>12 months</option></select>
        </div>
        <div className="ln-night" style={{ padding: 24, marginTop: 20 }}>
          <p>NestLens Command turns the recurring SEBI duties into dated tasks your team can tick off. Onboarding and data migration in 24 hours.</p>
          <Link className="ln-btn light" href="/contact" style={{ marginTop: 14 }}>Book a 20-minute walkthrough</Link>
        </div>
      </div>
    </div>
  )
}
