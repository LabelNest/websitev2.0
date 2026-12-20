'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { PRODUCT_URL } from '@/lib/tools/links'
import { getUtm, track, withUtmClient } from './track'

interface Props { token: string; toolId: string; product: string; productKey: 'orbit' | 'command' | 'ascent'; high: boolean; weakest: string; cta: { primary: string; secondary: string }; hasEmail: boolean; inGroup: boolean; audienceName: string }

export default function ResultActions(p: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [bench, setBench] = useState(true)
  const [sent, setSent] = useState(p.hasEmail)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const hp = useRef<HTMLInputElement>(null)
  const opened = useRef(Date.now())
  useEffect(() => { track('result_viewed', { toolId: p.toolId }) }, [p.toolId])
  const trial = withUtmClient(PRODUCT_URL[p.productKey], p.toolId)
  const campaign = p.weakest.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const trialWithArea = (() => { try { const u = new URL(trial); u.searchParams.set('utm_campaign', campaign); return u.toString() } catch { return trial } })()

  return (
    <>
      <div className="ln-night" style={{ padding: 22 }}>
        <p className="ln-eyebrow">Your next step</p>
        <h2 className="ln-h3">{p.high ? 'You are strong. Prove it against peers.' : `Your weakest area is ${p.weakest}.`}</h2>
        <p style={{ margin: '10px 0 16px' }}>{p.high ? `See how your score compares and keep it strong with ${p.product}.` : `${p.product} fixes this first. Try it free for 7 days with your own data.`}</p>
        <div style={{ display: 'grid', gap: 10 }}>
          <a className="ln-btn light" href={trialWithArea} onClick={() => track('cta_clicked', { toolId: p.toolId })}>{p.high ? `Benchmark with ${p.product}` : p.cta.primary}</a>
          <Link className="ln-btn lightline" href={withUtmClient('https://labelnest.in/contact', p.toolId).replace('https://labelnest.in', '')} onClick={() => track('cta_clicked', { toolId: p.toolId })}>{p.cta.secondary}</Link>
        </div>
      </div>
      <div className="tl-card">
        <h3>Email me the full report</h3>
        {sent ? <p className="tl-ok">Done. Check your inbox for the report. You will get two short follow-ups and one offer over five days. You can unsubscribe in any email.</p> : (
          <>
            <p className="ln-small">Optional. Name and email are asked only here.</p>
            <label className="f" htmlFor="r-name">Name</label><input id="r-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            <label className="f" htmlFor="r-email">Email</label><input id="r-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input ref={hp} className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" defaultValue="" />
            <label className="chk"><input type="checkbox" checked={bench} onChange={(e) => setBench(e.target.checked)} /><span>Include my answers, anonymised, in LabelNest benchmark reports. Ticked by default; untick to opt out.</span></label>
            <button className="ln-btn" disabled={busy} onClick={async () => {
              setMsg(''); setBusy(true)
              try {
                const r = await fetch('/api/tools/email', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: p.token, name, email, benchmarkConsent: bench, hp: hp.current?.value ?? '', openedAt: opened.current, utm: getUtm() }) })
                const j = (await r.json()) as { ok?: boolean; error?: string }
                if (j.ok) setSent(true); else setMsg(j.error ?? 'Please try again.')
              } catch { setMsg('Please try again.') } finally { setBusy(false) }
            }}>Email me the report</button>
            {msg && <p className="tl-err" role="alert">{msg}</p>}
            <p className="ln-small" style={{ marginTop: 8 }}>You get this report, then two short follow-ups and one offer over five days. <Link href="/tools/delete" className="ln-tlink">Delete my data</Link></p>
          </>
        )}
      </div>
      <div className="tl-card">
        <h3>Share the tool</h3>
        <p className="ln-small">Shares the test, not your score.</p>
        <span className="tl-code">labelnest.in/tools/{p.toolId}</span>
        <Link href={`/tools/groups/new?tool=${p.toolId}`} className="ln-btn line" style={{ alignSelf: 'flex-start', marginTop: 6 }}>Send it to a group</Link>
      </div>
      <p className="ln-small">Your answers are private. <Link href="/tools/privacy" className="ln-tlink">Privacy note</Link></p>
    </>
  )
}
