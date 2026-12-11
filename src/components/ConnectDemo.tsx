'use client'
import { useEffect, useRef, useState } from 'react'

// A ~10 second looping demo of an assistant answering from NestLens. Vector and text only, with invented sample data (no real firms,
// no assistant logos). It cycles three scenes: question typed, tools called, answer written. Reduced-motion visitors see the finished state.

type Scene = { app: string; q: string; tools: string[]; lines: { k?: string; v: string }[]; foot: string }

const SCENES: Scene[] = [
  {
    app: 'Claude', q: 'Which seed funds in India closed a fund this year?',
    tools: ['atlas_search', 'atlas_events_search'],
    lines: [{ v: 'Found 3 funds that closed in 2026. Sample data.' }, { k: 'Northgate Seed Fund I', v: 'closed Mar 2026 · USD 42M · fintech, SaaS' }, { k: 'Kaveri Early Fund II', v: 'closed Jun 2026 · USD 28M · consumer' }, { k: 'Lumen Pre-Seed Trust', v: 'closed Sep 2026 · USD 15M · climate' }],
    foot: 'Open in NestLens · 3 records linked',
  },
  {
    app: 'ChatGPT', q: 'Summarise my fund and tell me what needs attention.',
    tools: ['command_fund_summary', 'command_alerts'],
    lines: [{ v: 'Your fund at a glance. Sample data.' }, { k: 'Returns', v: 'TVPI 1.8x · DPI 0.4x' }, { k: 'Pipeline', v: '3 deals at term sheet, 1 stuck at diligence' }, { k: 'Needs attention', v: '2 overdue tasks, 1 capital call unpaid' }],
    foot: 'Read only · from your Command workspace',
  },
  {
    app: 'Gemini', q: 'What will investors ask us, and what is still missing?',
    tools: ['ascent_diligence_prep', 'ascent_readiness'],
    lines: [{ v: '15 likely investor questions. Sample data.' }, { k: 'Missing (2)', v: 'unit economics, risk plan' }, { k: 'Partial (8)', v: 'traction, legal, round terms…' }, { k: 'Fix first', v: 'add cost per customer and payback to your model' }],
    foot: 'Read only · from your Ascent data room',
  },
]

const T = { type: 1900, tools: 1500, line: 1100, hold: 2400 }

export default function ConnectDemo() {
  const [i, setI] = useState(0)
  const [chars, setChars] = useState(0)
  const [tools, setTools] = useState(0)
  const [lines, setLines] = useState(0)
  const [reduced, setReduced] = useState(false)
  const timers = useRef<number[]>([])
  const s = SCENES[i]

  useEffect(() => { setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])

  useEffect(() => {
    if (reduced) { setChars(s.q.length); setTools(s.tools.length); setLines(s.lines.length); return }
    setChars(0); setTools(0); setLines(0)
    const at = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)) }
    const step = Math.max(24, Math.floor(T.type / s.q.length))
    for (let c = 1; c <= s.q.length; c++) at(c * step, () => setChars(c))
    let t = s.q.length * step + 250
    s.tools.forEach((_, n) => at(t + n * (T.tools / s.tools.length), () => setTools(n + 1)))
    t += T.tools + 200
    s.lines.forEach((_, n) => at(t + n * T.line * 0.55, () => setLines(n + 1)))
    t += s.lines.length * T.line * 0.55 + T.hold
    at(t, () => setI((v) => (v + 1) % SCENES.length))
    return () => { timers.current.forEach(clearTimeout); timers.current = [] }
  }, [i, reduced, s])

  return (
    <div className="cd-win" role="img" aria-label="An animated example: a question typed into an AI assistant, NestLens tools running, and the answer appearing">
      <div className="cd-bar">
        <span className="cd-dots"><i /><i /><i /></span>
        <span className="cd-tabs">
          {SCENES.map((x, n) => <button key={x.app} type="button" className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Show the ${x.app} example`}>{x.app}</button>)}
        </span>
        <span className="cd-live"><b />NestLens connected</span>
      </div>
      <div className="cd-body">
        <div className="cd-q"><span>{s.q.slice(0, chars)}</span>{chars < s.q.length && <em />}</div>
        <div className="cd-tools">
          {s.tools.map((t, n) => <span key={t} className={n < tools ? 'show' : ''}><b>{n < tools - 1 || lines > 0 ? '✓' : '…'}</b>{t}</span>)}
        </div>
        <div className="cd-a">
          {s.lines.map((l, n) => (
            <p key={n} className={n < lines ? 'show' : ''}>{l.k && <strong>{l.k}</strong>}{l.v}</p>
          ))}
          <div className={`cd-foot ${lines >= s.lines.length ? 'show' : ''}`}>{s.foot}</div>
        </div>
      </div>
      <div className="cd-prog"><span key={i} style={{ animationDuration: `${SCENES.length ? 10 : 10}s` }} /></div>
    </div>
  )
}
