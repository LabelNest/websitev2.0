'use client'
import { useRef, useState } from 'react'
import { getUtm, track } from './track'

export default function WaitlistForm({ source }: { source: string }) {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [msg, setMsg] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const hp = useRef<HTMLInputElement>(null)
  const opened = useRef(Date.now())
  if (done) return <div style={{ background: '#E2F1EF', padding: 14 }}><b>You are on the Orbit v2.0 waitlist.</b><p className="ln-small" style={{ margin: '6px 0 0' }}>You will be among the first to get access.</p></div>
  return (
    <div style={{ background: '#E2F1EF', padding: 14 }}>
      <b>Join the Orbit v2.0 waitlist and be among the first users.</b>
      <label className="f" htmlFor={`wl-${source}`}>Work email</label>
      <input id={`wl-${source}`} type="email" autoComplete="email" placeholder="name@organisation.in" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input ref={hp} className="hp" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" aria-hidden="true" name="kx_ref_7" defaultValue="" />
      <label className="chk"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>LabelNest may email me about early access to Orbit v2.0. I can withdraw at any time. <a href="/tools/privacy">Privacy</a></span></label>
      <button className="ln-btn" disabled={busy} onClick={async () => {
        setMsg(''); setBusy(true)
        try {
          const r = await fetch('/api/tools/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, consent, source, utm: getUtm(), hp: hp.current?.value ?? '', openedAt: opened.current }) })
          const j = (await r.json()) as { ok?: boolean; error?: string }
          if (j.ok) { setDone(true); track('waitlist_joined') } else setMsg(j.error ?? 'Please try again.')
        } catch { setMsg('Please try again.') } finally { setBusy(false) }
      }}>Join the waitlist</button>
      {msg && <p className="tl-err" role="alert">{msg}</p>}
      <p className="ln-small" style={{ margin: '6px 0 0' }}>We email you only about v2.0 access.</p>
    </div>
  )
}
