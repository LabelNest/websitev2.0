'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getUtm, track } from './track'

interface ToolView { id: string; title: string; areas: Array<{ name: string; why: string; questions: string[] }> }
type Ans = Array<Array<0 | 1 | 2 | null>>
const OPTS: Array<[string, 0 | 1 | 2]> = [['Yes', 2], ['Partly', 1], ['No', 0]]

/** The test: one area per screen, a progress bar, back button, and answers saved in this browser so a refresh does not lose them. */
export default function TestClient({ tool }: { tool: ToolView }) {
  const router = useRouter()
  const params = useSearchParams()
  const g = params.get('g') ?? ''
  const storeKey = `ln_tool_${tool.id}${g ? `_${g}` : ''}`
  const empty = (): Ans => tool.areas.map((a) => a.questions.map(() => null))
  const [ans, setAns] = useState<Ans>(empty)
  const [step, setStep] = useState(0)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [bench, setBench] = useState(true)
  const opened = useRef(Date.now())
  const hp = useRef<HTMLInputElement>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storeKey)
      if (raw) { const s = JSON.parse(raw) as { ans: Ans; step: number }; if (s.ans?.length === tool.areas.length) { setAns(s.ans); setStep(Math.min(s.step ?? 0, tool.areas.length - 1)) } }
    } catch { /* start fresh */ }
    setReady(true)
  }, [storeKey, tool.areas.length])
  useEffect(() => { if (ready) try { localStorage.setItem(storeKey, JSON.stringify({ ans, step })) } catch { /* private mode */ } }, [ans, step, ready, storeKey])

  if (!ready) return <p className="ln-small">Loading your test...</p>
  const area = tool.areas[step]
  const total = tool.areas.reduce((n, a) => n + a.questions.length, 0)
  const done = ans.reduce((n, row) => n + row.filter((v) => v !== null).length, 0)
  const before = tool.areas.slice(0, step).reduce((n, a) => n + a.questions.length, 0)
  const complete = ans[step].every((v) => v !== null)
  const last = step === tool.areas.length - 1

  async function submit() {
    setBusy(true); setErr('')
    let share = { shareName: false, respondentName: '', respondentOrg: '' }
    try { const raw = sessionStorage.getItem(`ln_group_${g}`); if (raw) share = JSON.parse(raw) as typeof share } catch { /* none */ }
    try {
      const r = await fetch('/api/tools/submit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ toolId: tool.id, answers: ans, groupCode: g || undefined, utm: getUtm(), benchmarkConsent: bench, hp: hp.current?.value ?? '', openedAt: opened.current, ...share }) })
      const j = (await r.json()) as { token?: string; error?: string }
      if (!j.token) { setErr(j.error ?? 'Please try again.'); setBusy(false); return }
      try { localStorage.removeItem(storeKey) } catch { /* ignore */ }
      router.push(`/tools/result/${j.token}`)
    } catch { setErr('Please check your connection and try again.'); setBusy(false) }
  }

  return (
    <div>
      <p className="ln-small"><Link href={`/tools/${tool.id}`} className="ln-tlink">{tool.title}</Link> / questions</p>
      <div className="tl-row" style={{ justifyContent: 'space-between', margin: '14px 0 6px' }}>
        <span className="ln-small">Area {step + 1} of {tool.areas.length}</span>
        <span className="ln-small">{done} of {total} answered · saved in your browser</span>
      </div>
      <div className="tl-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}><i style={{ width: `${(done / total) * 100}%` }} /></div>
      <p className="ln-eyebrow" style={{ marginTop: 28 }}>{area.name}</p>
      <h1 className="ln-h3" style={{ marginBottom: 8 }}>{area.why}</h1>
      <div className="tl-card" style={{ marginTop: 14 }}>
        {area.questions.map((q, qi) => (
          <fieldset key={qi} className="tl-q" style={{ border: 0, borderBottom: '1px solid var(--border)', margin: 0, padding: '18px 0' }}>
            <legend style={{ padding: 0 }}><b>{before + qi + 1}.</b> {q}</legend>
            <div className="tl-opts">
              {OPTS.map(([label, val]) => (
                <label key={label}><input type="radio" name={`q${step}_${qi}`} checked={ans[step][qi] === val} onChange={() => setAns((a) => a.map((row, ri) => ri === step ? row.map((c, ci) => ci === qi ? val : c) : row))} /><span>{label}</span></label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      {last && <label className="chk" style={{ marginTop: 16 }}><input type="checkbox" checked={bench} onChange={(e) => setBench(e.target.checked)} /><span>Include my answers, anonymised, in LabelNest benchmark reports. Ticked by default; untick to opt out.</span></label>}
      <input ref={hp} className="hp" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" aria-hidden="true" name="kx_ref_7" defaultValue="" />
      {err && <p className="tl-err" role="alert">{err}</p>}
      <div className="tl-row" style={{ marginTop: 20, justifyContent: 'space-between' }}>
        <button className="ln-btn line" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button className="ln-btn" disabled={!complete || busy} onClick={() => { if (last) { void submit() } else { setStep(step + 1); window.scrollTo(0, 0) } }}>{last ? (busy ? 'Scoring...' : 'See my result') : 'Next area'}</button>
      </div>
      <p className="ln-small" style={{ marginTop: 18 }}>Your answers are private. Your score shows straight after the last question; the full report needs your email. <Link href="/tools/privacy" className="ln-tlink">Privacy note</Link></p>
    </div>
  )
}
