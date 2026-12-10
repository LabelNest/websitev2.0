'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import GiftScene, { type SceneHandle } from './GiftScene'

interface Result { emailed?: boolean; rare?: number; percent: number; orbitPercent: number; atlasMonths: number; code: string; expiresAt: string; expired: boolean }
type View = 'checking' | 'ready' | 'working' | 'result' | 'ended' | 'full' | 'error'

const IST: Intl.DateTimeFormatOptions = { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }
const NEW_YEAR = new Date('2027-01-01T00:00:00+05:30').getTime()
const BULB = ['#ff5d5d', '#ffd166', '#5dd39e', '#5db7ff', '#c77dff']

// stable "random" stars so server and browser draw the same sky
function stars(n: number) {
  let s = 7
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
  return Array.from({ length: n }, () => ({ x: rnd() * 100, y: rnd() * 70, r: 1 + rnd() * 2, d: rnd() * 4, t: 2 + rnd() * 3 }))
}

export default function GiftClient() {
  const [view, setView] = useState<View>('checking')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [shown, setShown] = useState<number | null>(null)
  const [res, setRes] = useState<Result | null>(null)
  const [secs, setSecs] = useState(5)
  const [copied, setCopied] = useState(false)
  const [days, setDays] = useState<number | null>(null)
  const scene = useRef<SceneHandle>(null)
  const sky = useMemo(() => stars(70), [])

  useEffect(() => {
    const tick = setTimeout(() => setDays(Math.max(0, Math.ceil((NEW_YEAR - Date.now()) / 86_400_000))), 0)
    fetch('/api/gift/claim').then(r => r.json()).then(d => {
      setView(d.state === 'ended' ? 'ended' : d.state === 'full' ? 'full' : d.state === 'open' ? 'ready' : 'error')
    }).catch(() => setView('error'))
    return () => clearTimeout(tick)
  }, [])

  async function reveal() {
    setMsg(null)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setMsg('Please enter a valid email.'); return }
    setView('working')
    // the numbers roll while the server answers: the discount itself is drawn on the server
    const t = setInterval(() => setShown(25 + Math.floor(Math.random() * 6) * 5), 80)
    try {
      const r = await fetch('/api/gift/claim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      const d = await r.json()
      await new Promise(ok => setTimeout(ok, 1600))
      clearInterval(t)
      if (d.state === 'ok') { setSecs(5); setRes(d as Result); setShown(d.percent); setView('result'); scene.current?.celebrate() }
      else if (d.state === 'ended' || d.state === 'full') setView(d.state)
      else { setMsg(d.error ?? 'Something went wrong. Please try again.'); setView('ready') }
    } catch {
      clearInterval(t)
      setMsg('Something went wrong. Please try again.')
      setView('ready')
    }
  }

  // The code is shown for 5 seconds, then hidden: it is in the person's inbox (and a repeat claim shows it again the same way).
  useEffect(() => {
    if (view !== 'result' || !res?.emailed || res.expired) return
    const t = setInterval(() => setSecs(s => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [view, res])

  async function copy() {
    if (!res) return
    try { await navigator.clipboard.writeText(res.code); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* the code is on screen to select */ }
  }

  const open = view === 'result'
  const shaking = view === 'working'
  const finished = view === 'ended' || view === 'full'

  return (
    <div className="g-root">
      <style>{CSS}</style>
      <GiftScene ref={scene} />

      {/* sky */}
      <div className="g-sky" aria-hidden="true">
        <div className="g-aurora a1" /><div className="g-aurora a2" /><div className="g-aurora a3" />
        <div className="g-moon" />
        {sky.map((s, i) => <span key={i} className="g-star" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r, height: s.r, animationDelay: `${s.d}s`, animationDuration: `${s.t}s` }} />)}
      </div>

      {/* string of lights */}
      <svg className="g-lights" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,6 Q125,58 250,10 T500,10 T750,10 T1000,6" fill="none" stroke="#1d2447" strokeWidth="2" />
      </svg>
      <div className="g-bulbs" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{ left: `${(i + 0.5) * (100 / 22)}%`, top: `${Math.abs(Math.sin((i / 22) * Math.PI * 4)) * 22 + 4}px`, background: BULB[i % 5], color: BULB[i % 5], animationDelay: `${(i % 7) * 0.28}s` }} />
        ))}
      </div>

      <header className="g-nav">
        <Link href="/" className="g-brand">LabelNest</Link>
        {days !== null && days > 0 && <span className="g-chip">{days} day{days === 1 ? '' : 's'} to 2027</span>}
      </header>

      <main className="g-main">
        {!finished && (
          <>
            <p className="g-line l1">2026 is almost done.</p>
            <p className="g-line l2">We hid something for you.</p>

            {/* the gift */}
            <div className={`g-gift ${shaking ? 'shake' : ''} ${open ? 'open' : ''}`} aria-hidden="true">
              <div className="g-rays" />
              <div className="g-glow" />
              <div className="g-lid"><i className="bow b1" /><i className="bow b2" /><i className="knot" /></div>
              <div className="g-box"><i className="rib" /></div>
            </div>

            {!open && (
              <>
                <h1 className="g-title">Your year-end gift is inside.</h1>
                <p className="g-sub">Every person who opens it gets a discount. It is a surprise, and it is random: most gifts are 25% to 50% off, and a very few people win something far bigger.</p>
                {shaking && shown !== null ? (
                  <div className="g-roll">{shown}<small>%</small></div>
                ) : (
                  <>
                    <div className="g-row">
                      <input className="g-input" type="email" placeholder="your@email.com" value={email} disabled={view !== 'ready'}
                        onChange={e => setEmail(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && view === 'ready') reveal() }} />
                      <button className="g-btn" disabled={view !== 'ready'} onClick={reveal}>Reveal my discount</button>
                    </div>
                    {msg && <p className="g-err">{msg}</p>}
                    {view === 'error' && <p className="g-err">We could not load the offer. Please try again in a minute.</p>}
                  </>
                )}
                <p className="g-fine">Your discount is random. One claim per email. We email your code to you. It is valid for 48 hours from the moment you reveal it.</p>
              </>
            )}

            {open && res && (
              <div className="g-result">
                {res.rare ? (
                  <div className="g-rare" role="status">
                    <div className="g-rare-tag">{res.rare === 1 ? 'One winner. Only you.' : `Only ${res.rare} people get this`}</div>
                    <div className="g-rare-txt">
                      {res.rare === 1
                        ? 'Out of everyone who opens this gift, exactly one person gets 90% off. You are that person. Nobody else will see this number.'
                        : `Out of everyone who opens this gift, only ${res.rare} people get ${res.percent}% off. You are one of them. Most people get 25% to 50%.`}
                    </div>
                  </div>
                ) : null}
                <h1 className="g-title big">You got <span className="g-hot">{res.percent}% off</span>.</h1>
                {res.expired ? (
                  <p className="g-sub">This code ({res.code}) has expired. Each code lasts 48 hours. <Link className="g-link" href="/contact">Get in touch</Link> if you would like to talk.</p>
                ) : (
                  <>
                    <div className="g-card">
                      {res.emailed && secs === 0 ? (
                        <>
                          <div className="g-label">Check your email</div>
                          <div className="g-code" style={{ fontSize: 22, letterSpacing: 0 }}>Your code is in your inbox</div>
                          <div className="g-note">We sent it to {email.trim().toLowerCase()}. If you do not see it, look in spam. Lost it? Come back here with the same email to see the same code again.</div>
                        </>
                      ) : (
                        <>
                          <div className="g-label">Your code{res.emailed ? ` · hides in ${secs}s` : ''}</div>
                          <div className="g-code">{res.code}</div>
                          <button className="g-btn small" onClick={copy}>{copied ? 'Copied' : 'Copy code'}</button>
                          <div className="g-note">Valid for 48 hours, until {new Date(res.expiresAt).toLocaleString('en-IN', IST)} IST. Single use. {res.emailed ? 'We have also emailed it to you.' : 'We could not email it, so keep this page or copy it now.'}</div>
                        </>
                      )}
                    </div>
                    <div className="g-card plain">
                      <div className="g-label">What your gift covers</div>
                      <ul className="g-list">
                        <li><b>Ascent</b>, our data room and pitch deck analyser: {res.percent}% off your first year. Sign in to NestLens, open Plans &amp; Credits, choose Upgrade plan and enter the code at checkout.</li>
                        <li><b>NestHR</b> and <b>Orbit</b> (programme management): NestHR {res.percent}% off, Orbit {res.orbitPercent}% off. Tell us the code when you book a call, and we will apply it.</li>
                        <li><b>Atlas</b>: no discount, but {res.atlasMonths} extra month{res.atlasMonths === 1 ? '' : 's'} on your plan. Mention the code on a call.</li>
                        <li><b>Command</b> (for funds): book a call and we will tell you what we can add.</li>
                      </ul>
                    </div>
                    <div className="g-actions">
                      <a className="g-btn" href="https://nestlens.labelnest.in/workspace/subscription">Use it in NestLens</a>
                      <Link className="g-link" href="/contact">Contact us with your code</Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </>
        )}

        {view === 'ended' && (<div className="g-end"><h1 className="g-title">This gift has ended.</h1><p className="g-sub">The year-end offer closed on 31 December. Thank you for being here, and a happy new year. Keep an eye on our posts for the next one.</p><Link className="g-link" href="/">Back to LabelNest</Link></div>)}
        {view === 'full' && (<div className="g-end"><h1 className="g-title">All the gifts are claimed.</h1><p className="g-sub">Every gift for this round has gone. Thank you for coming by, and a happy new year. Keep an eye on our posts for the next one.</p><Link className="g-link" href="/">Back to LabelNest</Link></div>)}
      </main>

      {/* snowy ground and trees */}
      <svg className="g-ground" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,120 Q150,70 320,110 T640,100 T1000,90 L1000,220 L0,220Z" fill="#dfe8ff" opacity=".18" />
        <path d="M0,160 Q200,120 420,150 T800,140 T1000,150 L1000,220 L0,220Z" fill="#eef3ff" opacity=".9" />
        {[[70, 1], [190, 0.7], [820, 0.85], [930, 1.1]].map(([x, s], i) => (
          <g key={i} transform={`translate(${x},${150 - 26 * s}) scale(${s})`}>
            <polygon points="0,-90 -34,-30 34,-30" fill="#0f5132" /><polygon points="0,-62 -42,2 42,2" fill="#146c43" /><polygon points="0,-30 -52,36 52,36" fill="#198754" />
            <rect x="-6" y="36" width="12" height="14" fill="#5b3a29" />
            {[[-10, -70], [8, -48], [-22, -22], [20, -10], [-34, 16], [30, 22], [0, 8]].map(([lx, ly], j) => <circle key={j} className="tl" cx={lx} cy={ly} r="3.2" fill={BULB[(i + j) % 5]} style={{ animationDelay: `${(j % 4) * 0.4}s` }} />)}
            <polygon points="0,-102 4,-92 14,-92 6,-86 9,-76 0,-82 -9,-76 -6,-86 -14,-92 -4,-92" fill="#ffd166" className="tl" />
          </g>
        ))}
      </svg>
    </div>
  )
}

const CSS = `
.g-root{position:relative;height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden;color:#f5f7ff;font-family:'Inter',system-ui,sans-serif;background:radial-gradient(120% 90% at 50% 0%,#241a63 0%,#101440 45%,#070a22 100%)}
.g-sky{position:absolute;inset:0;overflow:hidden}
.g-aurora{position:absolute;width:70vw;height:46vh;border-radius:50%;filter:blur(70px);opacity:.38;mix-blend-mode:screen;animation:drift 16s ease-in-out infinite alternate}
.a1{left:-10vw;top:-8vh;background:#3be8b0}.a2{right:-14vw;top:4vh;background:#8f5bff;animation-duration:21s}.a3{left:18vw;top:18vh;background:#ff6fb1;opacity:.22;animation-duration:26s}
@keyframes drift{0%{transform:translate(0,0) scale(1)}100%{transform:translate(8vw,6vh) scale(1.25)}}
.g-moon{position:absolute;right:9vw;top:16vh;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fffbe8,#f5e7a8 60%,#e9d27d);box-shadow:0 0 70px 24px rgba(255,244,190,.28)}
.g-star{position:absolute;border-radius:50%;background:#fff;opacity:.2;animation:twinkle 3s ease-in-out infinite}
@keyframes twinkle{0%,100%{opacity:.15;transform:scale(.8)}50%{opacity:1;transform:scale(1.35)}}
.g-lights{position:absolute;left:0;top:0;width:100%;height:56px;z-index:2}
.g-bulbs{position:absolute;left:0;top:0;width:100%;height:60px;z-index:3}
.g-bulbs i{position:absolute;width:11px;height:15px;border-radius:50% 50% 55% 55%;transform:translateX(-50%);box-shadow:0 0 14px 4px currentColor;animation:bulb 1.8s ease-in-out infinite}
@keyframes bulb{0%,100%{opacity:.35;filter:brightness(.8)}50%{opacity:1;filter:brightness(1.4)}}
.g-nav{position:relative;z-index:6;display:flex;justify-content:space-between;align-items:center;padding:clamp(12px,3vh,34px) clamp(16px,4vw,48px) 0;flex:none}
.g-brand{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;letter-spacing:-.03em;font-size:20px;color:#fff}
.g-chip{font-size:12.5px;padding:6px 12px;border-radius:99px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(6px);animation:fadeUp .8s 2.4s both}
.g-main{position:relative;z-index:6;max-width:600px;width:100%;margin:0 auto;padding:6px 20px clamp(80px,13vh,150px);text-align:center;flex:1;min-height:0;overflow-y:auto;scrollbar-width:none}.g-main::-webkit-scrollbar{display:none}
.g-line{margin:0;font-size:clamp(15px,2.2vw,19px);letter-spacing:.14em;text-transform:uppercase;color:#cbd2ff;opacity:0;animation:cine 1.6s ease both}
.l1{animation-delay:.2s;margin-top:clamp(10px,3vh,34px)}.l2{animation-delay:1.3s;color:#ffd166;margin-bottom:6px}
@keyframes cine{0%{opacity:0;filter:blur(12px);transform:translateY(14px) scale(1.06)}100%{opacity:1;filter:blur(0);transform:none}}
@keyframes fadeUp{0%{opacity:0;transform:translateY(18px)}100%{opacity:1;transform:none}}
.g-title{font-family:'Bricolage Grotesque',sans-serif;font-size:clamp(28px,min(6.4vw,7.2vh),58px);font-weight:800;letter-spacing:-.04em;line-height:1.06;margin:18px 0 14px;animation:fadeUp 1s 2.1s both}
.g-title.big{animation:pop .8s cubic-bezier(.2,1.4,.4,1) both;margin-top:6px}
.g-hot{background:linear-gradient(90deg,#ffd166,#ff6fb1,#8f5bff,#ffd166);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 3s linear infinite}
@keyframes shine{to{background-position:300% 0}}
@keyframes pop{0%{opacity:0;transform:scale(.4)}100%{opacity:1;transform:none}}
.g-sub{font-size:clamp(15px,2vw,17.5px);line-height:1.7;color:#d6dbff;margin:0 auto 24px;max-width:470px;animation:fadeUp 1s 2.4s both}
.g-row{display:flex;gap:10px;max-width:470px;margin:0 auto;animation:fadeUp 1s 2.7s both}
.g-input{flex:1;min-width:0;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);border-radius:12px;padding:14px 16px;font-size:15px;color:#fff;outline:none;backdrop-filter:blur(6px)}
.g-input::placeholder{color:#aab2e8}.g-input:focus{border-color:#ffd166;box-shadow:0 0 0 3px rgba(255,209,102,.25)}
.g-btn{display:inline-block;background:linear-gradient(135deg,#ffd166,#ff9f1c);color:#2a1a00;border:0;border-radius:12px;padding:14px 22px;font-size:15px;font-weight:700;cursor:pointer;white-space:nowrap;text-decoration:none;box-shadow:0 8px 28px rgba(255,159,28,.35);transition:transform .15s}
.g-btn:hover:not(:disabled){transform:translateY(-2px) scale(1.02)}.g-btn:disabled{opacity:.55;cursor:default}.g-btn.small{padding:9px 16px;font-size:13.5px;margin-top:12px}
.g-err{color:#ff9aa8;font-size:14px;margin-top:12px}
.g-fine{font-size:12.5px;line-height:1.7;color:#9aa3df;margin-top:22px;animation:fadeUp 1s 3s both}
.g-roll{font-family:'Bricolage Grotesque',sans-serif;font-size:clamp(84px,18vw,130px);font-weight:800;line-height:1;margin:6px 0 20px;color:#ffd166;text-shadow:0 0 40px rgba(255,209,102,.7);animation:flick .16s steps(2) infinite}
.g-roll small{font-size:.5em}
@keyframes flick{50%{transform:translateY(-4px);opacity:.85}}
.g-gift{position:relative;width:150px;height:150px;margin:26px auto 4px;animation:bob 3.4s ease-in-out infinite,fadeUp 1s 1.9s both}
@keyframes bob{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-10px) rotate(1.5deg)}}
.g-gift.shake{animation:rattle .09s linear infinite}
@keyframes rattle{0%{transform:translate(-3px,0) rotate(-4deg)}50%{transform:translate(3px,-2px) rotate(4deg)}100%{transform:translate(-3px,1px) rotate(-3deg)}}
.g-box{position:absolute;left:12px;right:12px;bottom:0;height:92px;border-radius:6px;background:linear-gradient(160deg,#e63946,#a4161a);box-shadow:0 18px 40px rgba(0,0,0,.45)}
.rib{position:absolute;left:50%;top:0;bottom:0;width:22px;margin-left:-11px;background:linear-gradient(90deg,#f2b705,#ffe08a,#f2b705)}
.g-lid{position:absolute;left:4px;right:4px;top:30px;height:34px;border-radius:6px;background:linear-gradient(160deg,#ff4d5a,#c1121f);z-index:2;transition:transform .9s cubic-bezier(.2,1.2,.4,1),opacity .9s;box-shadow:0 6px 14px rgba(0,0,0,.3)}
.g-lid::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:22px;margin-left:-11px;background:linear-gradient(90deg,#f2b705,#ffe08a,#f2b705)}
.bow{position:absolute;top:-22px;width:30px;height:26px;border:6px solid #ffd166;border-radius:50% 50% 8% 50%;z-index:3}
.b1{left:50%;margin-left:-36px;transform:rotate(-18deg)}.b2{left:50%;margin-left:6px;transform:scaleX(-1) rotate(-18deg)}
.knot{position:absolute;left:50%;top:-8px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#ffd166;z-index:4}
.g-gift.open .g-lid{transform:translate(70px,-150px) rotate(38deg);opacity:0}
.g-gift.open{animation:bob 3.4s ease-in-out infinite}
.g-glow{position:absolute;left:50%;top:20px;width:170px;height:170px;margin-left:-85px;border-radius:50%;background:radial-gradient(circle,rgba(255,209,102,.9),transparent 65%);opacity:0;transition:opacity .6s;z-index:0}
.g-rays{position:absolute;left:50%;top:50px;width:620px;height:620px;margin:-310px 0 0 -310px;opacity:0;transition:opacity .8s;z-index:0;background:repeating-conic-gradient(from 0deg,rgba(255,209,102,.34) 0 7deg,transparent 7deg 22deg);-webkit-mask:radial-gradient(circle,#000 0,transparent 68%);mask:radial-gradient(circle,#000 0,transparent 68%);animation:spin 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.g-gift.open .g-glow,.g-gift.open .g-rays{opacity:1}
.g-box,.g-lid{position:absolute}
.g-rare{margin:6px auto 4px;max-width:480px;padding:14px 18px;border-radius:16px;border:2px solid #ffd166;background:linear-gradient(135deg,rgba(255,209,102,.22),rgba(255,111,177,.18));box-shadow:0 0 38px rgba(255,209,102,.45);animation:pop .8s cubic-bezier(.2,1.4,.4,1) both}
.g-rare-tag{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:clamp(18px,3.4vw,24px);letter-spacing:.04em;text-transform:uppercase;color:#ffd166}
.g-rare-txt{font-size:14.5px;line-height:1.6;color:#fff;margin-top:6px}
.g-result{animation:fadeUp .9s .3s both}
.g-card{position:relative;margin:16px 0 0;padding:22px 22px 18px;border-radius:18px;text-align:center;border:2px solid transparent;background:linear-gradient(#0e123c,#0e123c) padding-box,conic-gradient(from var(--a,0deg),#ffd166,#ff6fb1,#8f5bff,#3be8b0,#ffd166) border-box;animation:rot 4s linear infinite}
@property --a{syntax:'<angle>';initial-value:0deg;inherits:false}
@keyframes rot{to{--a:360deg}}
.g-card.plain{text-align:left;animation:none;border:1px solid rgba(255,255,255,.16);background:rgba(14,18,60,.72)}
.g-label{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#aab2e8;margin-bottom:8px}
.g-code{font-family:'JetBrains Mono',monospace;font-size:clamp(24px,5vw,32px);font-weight:700;letter-spacing:.08em;color:#ffd166;user-select:all;text-shadow:0 0 22px rgba(255,209,102,.6)}
.g-note{font-size:13.5px;color:#cbd2ff;margin-top:12px;line-height:1.6}
.g-list{margin:0;padding-left:18px;line-height:1.75;font-size:14.5px;color:#dfe3ff}.g-list li{margin-bottom:4px}
.g-actions{display:flex;gap:18px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:22px}
.g-link{color:#ffd166;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.g-end{margin-top:12vh}
.g-ground{position:absolute;left:0;bottom:0;width:100%;height:clamp(150px,22vw,230px);z-index:4;pointer-events:none}
.tl{animation:bulb 1.6s ease-in-out infinite}
@media(max-width:520px){.g-row{flex-direction:column}}
@media(max-height:780px){.g-gift{transform-origin:50% 0;margin:10px auto -30px;scale:.78}.g-title{margin:10px 0 8px}.g-sub{margin-bottom:14px;line-height:1.55}.g-fine{margin-top:12px}}
@media(max-height:640px){.g-gift{scale:.6;margin:6px auto -52px}.g-sub{font-size:14px}.g-line{font-size:14px}.g-fine{display:none}}
@media(prefers-reduced-motion:reduce){.g-root *{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important}}
`
