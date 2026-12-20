'use client'
import { useRef, useState } from 'react'

/** One email box for "send me a fresh dashboard link" and "delete my data". Same answer whether or not the address is known. */
export default function EmailRequestForm({ endpoint, button, doneText }: { endpoint: string; button: string; doneText: string }) {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const hp = useRef<HTMLInputElement>(null)
  const opened = useRef(Date.now())
  if (done) return <p className="tl-ok">{doneText}</p>
  return (
    <div>
      <label className="f" htmlFor="rq-email">Email address</label>
      <input id="rq-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input ref={hp} className="hp" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" aria-hidden="true" name="kx_ref_7" defaultValue="" />
      <button className="ln-btn" style={{ marginTop: 12 }} disabled={busy || !email} onClick={async () => {
        setErr(''); setBusy(true)
        try {
          const r = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, hp: hp.current?.value ?? '', openedAt: opened.current }) })
          const j = (await r.json()) as { ok?: boolean; error?: string }
          if (j.ok) setDone(true); else setErr(j.error ?? 'Please try again.')
        } catch { setErr('Please try again.') } finally { setBusy(false) }
      }}>{button}</button>
      {err && <p className="tl-err" role="alert">{err}</p>}
    </div>
  )
}
