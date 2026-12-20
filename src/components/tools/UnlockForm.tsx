'use client'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getUtm } from './track'

/** The email step. Giving an email opens the full report on this page (the server only sends the detail once an email is on the result) and emails a copy. */
export default function UnlockForm({ token, areaCount }: { token: string; areaCount: number }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [bench, setBench] = useState(true)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const hp = useRef<HTMLInputElement>(null)
  const opened = useRef(Date.now())
  return (
    <div className="tl-card" style={{ borderColor: 'var(--teal)' }}>
      <span className="tl-tag">Full report</span>
      <h2 className="ln-h3" style={{ margin: '6px 0 0' }}>See your full report</h2>
      <p style={{ margin: '4px 0 8px' }}>Your score by all {areaCount} areas, your three biggest gaps and one fix for each. Give your email and it opens right here. We email you a copy too.</p>
      <label className="f" htmlFor="u-name">Name <small>(optional)</small></label><input id="u-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label className="f" htmlFor="u-email">Email</label><input id="u-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input ref={hp} className="hp" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" aria-hidden="true" name="kx_ref_7" defaultValue="" />
      <label className="chk"><input type="checkbox" checked={bench} onChange={(e) => setBench(e.target.checked)} /><span>Include my answers, anonymised, in LabelNest benchmark reports. Ticked by default; untick to opt out.</span></label>
      <button className="ln-btn" disabled={busy} onClick={async () => {
        setMsg(''); setBusy(true)
        try {
          const r = await fetch('/api/tools/email', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token, name, email, benchmarkConsent: bench, hp: hp.current?.value ?? '', openedAt: opened.current, utm: getUtm() }) })
          const j = (await r.json()) as { ok?: boolean; error?: string }
          if (j.ok) router.refresh(); else setMsg(j.error ?? 'Please try again.')
        } catch { setMsg('Please try again.') } finally { setBusy(false) }
      }}>Show my full report</button>
      {msg && <p className="tl-err" role="alert">{msg}</p>}
      <p className="ln-small" style={{ marginTop: 8 }}>You then get two short follow-ups and one offer over five days; unsubscribe in any email. <Link href="/tools/delete" className="ln-tlink">Delete my data</Link> · <Link href="/tools/privacy" className="ln-tlink">Privacy note</Link></p>
    </div>
  )
}
