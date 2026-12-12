'use client'

// An animated check-in scene for the Samaroh page: guests walk up, show a ticket, get scanned,
// pick up a badge and go in, while the count at the door goes up. Pure CSS animation, no video file.
// With reduced motion it shows the finished state instead.

const GUESTS = [
  { skin: '#e8b48a', shirt: '#f0386b', hair: '#2a1d16', h: 0 },
  { skin: '#c68a63', shirt: '#2f6df6', hair: '#17110d', h: 6 },
  { skin: '#f1c9a5', shirt: '#ff8a1f', hair: '#6b3d1f', h: -4 },
  { skin: '#8d5a3b', shirt: '#14a37f', hair: '#0f0b09', h: 8 },
  { skin: '#e0a47a', shirt: '#7c4dff', hair: '#2a1d16', h: -2 },
  { skin: '#b97a52', shirt: '#e5484d', hair: '#120d0a', h: 4 },
]

const CYCLE = 14 // seconds
const STEP = 1.8 // seconds between guests
const ARRIVE = 3.4 // seconds after a guest starts that the scan happens

function pct(sec: number) { return ((sec / CYCLE) * 100).toFixed(2) }

function css() {
  // The counter column steps up each time a guest is scanned.
  const stops: string[] = ['0%{transform:translateY(0)}']
  GUESTS.forEach((_, i) => {
    const t = i * STEP + ARRIVE
    stops.push(`${pct(t - 0.01)}%{transform:translateY(-${i}em)}`)
    stops.push(`${pct(t + 0.15)}%{transform:translateY(-${i + 1}em)}`)
  })
  stops.push(`${pct(CYCLE - 0.6)}%{transform:translateY(-${GUESTS.length}em)}`)
  stops.push('100%{transform:translateY(-' + GUESTS.length + 'em)}')
  return `
.sm-scene{position:relative;width:100%;aspect-ratio:900/500;border-radius:20px;overflow:hidden;background:linear-gradient(160deg,#101a2e 0%,#1b1840 55%,#3a1646 100%);box-shadow:0 30px 80px -30px rgba(240,56,107,.45)}
.sm-scene svg{position:absolute;inset:0;width:100%;height:100%}
.sm-g{animation:sm-walk ${CYCLE}s linear var(--d) infinite both;opacity:0}
.sm-ticket{animation:sm-ticket ${CYCLE}s linear var(--d) infinite both}
.sm-badge{animation:sm-badge ${CYCLE}s linear var(--d) infinite both;opacity:0}
.sm-chip{animation:sm-chip ${CYCLE}s linear var(--d) infinite both;opacity:0}
.sm-beam{animation:sm-beam ${CYCLE}s linear var(--d) infinite both;opacity:0}
.sm-bob{animation:sm-bob .55s ease-in-out infinite alternate}
@keyframes sm-bob{from{transform:translateY(0)}to{transform:translateY(-4px)}}
@keyframes sm-walk{
 0%{opacity:0;transform:translateX(-90px)}
 2%{opacity:1}
 ${pct(ARRIVE - 0.4)}%{opacity:1;transform:translateX(560px)}
 ${pct(ARRIVE + 0.6)}%{opacity:1;transform:translateX(560px)}
 ${pct(ARRIVE + 2.4)}%{opacity:1;transform:translateX(800px)}
 ${pct(ARRIVE + 2.9)}%{opacity:0;transform:translateX(830px)}
 100%{opacity:0;transform:translateX(830px)}
}
@keyframes sm-ticket{0%,${pct(ARRIVE - 0.1)}%{opacity:1}${pct(ARRIVE + 0.2)}%,100%{opacity:0}}
@keyframes sm-badge{0%,${pct(ARRIVE + 0.1)}%{opacity:0;transform:scale(.4)}${pct(ARRIVE + 0.5)}%,100%{opacity:1;transform:scale(1)}}
@keyframes sm-chip{0%,${pct(ARRIVE - 0.05)}%{opacity:0;transform:translateY(8px)}${pct(ARRIVE + 0.25)}%,${pct(ARRIVE + 1.5)}%{opacity:1;transform:translateY(0)}${pct(ARRIVE + 1.9)}%,100%{opacity:0;transform:translateY(-6px)}}
@keyframes sm-beam{0%,${pct(ARRIVE - 0.2)}%{opacity:0}${pct(ARRIVE)}%{opacity:.9}${pct(ARRIVE + 0.4)}%,100%{opacity:0}}
.sm-hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;pointer-events:none}
.sm-tag{font:600 11px system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#ffffffb3;background:#ffffff14;border:1px solid #ffffff26;border-radius:999px;padding:6px 12px}
.sm-count{font:600 12px system-ui,sans-serif;color:#fff;background:#ffffff14;border:1px solid #ffffff26;border-radius:14px;padding:8px 14px;text-align:right}
.sm-count b{display:block;height:1em;overflow:hidden;font:700 30px/1em system-ui,sans-serif;color:#ff8a1f;margin-top:2px}
.sm-col{display:block;animation:sm-cnt ${CYCLE}s steps(1,end) infinite}
.sm-col span{display:block;height:1em}
@keyframes sm-cnt{${stops.join('')}}
.sm-cap{position:absolute;left:0;right:0;bottom:0;padding:14px 18px;background:linear-gradient(0deg,#0b1020cc,transparent);color:#fff;font:500 14px system-ui,sans-serif;text-align:center}
@media (prefers-reduced-motion:reduce){
 .sm-g,.sm-ticket,.sm-badge,.sm-chip,.sm-beam,.sm-col,.sm-bob{animation:none!important}
 .sm-g{opacity:1;transform:translateX(calc(560px + var(--i)*60px))}
 .sm-ticket{opacity:0}.sm-badge{opacity:1}.sm-chip{opacity:0}
 .sm-col{transform:translateY(-${GUESTS.length}em)}
}
@media (max-width:560px){.sm-count b{font-size:24px}.sm-cap{font-size:12px;padding:10px}}
`
}

export default function SamarohScene() {
  return (
    <div className="sm-scene" role="img" aria-label="Animation: guests arrive at the door of an event, show a ticket, are scanned and checked in, and the count of people inside goes up.">
      <style>{css()}</style>
      <svg viewBox="0 -50 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="smfloor" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffffff22" /><stop offset="1" stopColor="#ffffff05" /></linearGradient>
          <linearGradient id="smdoor" x1="0" x2="1"><stop offset="0" stopColor="#ff8a1f" /><stop offset="1" stopColor="#f0386b" /></linearGradient>
        </defs>
        {/* string lights */}
        <path d="M0 70 Q225 130 450 70 T900 70" stroke="#ffffff30" strokeWidth="2" fill="none" />
        {[40, 130, 220, 310, 400, 490, 580, 670, 760, 850].map((x, i) => (
          <circle key={x} cx={x} cy={70 + Math.sin(i * 0.7) * 22 + 22} r="5" fill={i % 2 ? '#ff8a1f' : '#f0386b'} opacity=".85" />
        ))}
        {/* floor */}
        <rect x="0" y="318" width="900" height="132" fill="url(#smfloor)" />
        <line x1="0" y1="318" x2="900" y2="318" stroke="#ffffff26" />
        {/* the door */}
        <rect x="770" y="130" width="104" height="188" rx="52" ry="52" fill="#0b1020" stroke="url(#smdoor)" strokeWidth="5" />
        <rect x="786" y="150" width="72" height="168" rx="36" fill="#ffb86b" opacity=".18" />
        <text x="822" y="116" textAnchor="middle" fill="#ffffffcc" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700" letterSpacing="2">ENTRY</text>
        {/* scanner stand */}
        <rect x="678" y="236" width="10" height="82" rx="4" fill="#ffffff55" />
        <rect x="660" y="206" width="46" height="40" rx="9" fill="#1d2748" stroke="#ffffff55" />
        <rect x="668" y="214" width="30" height="24" rx="4" fill="#0b1020" />
        {GUESTS.map((_, i) => <rect key={i} className="sm-beam" style={{ ['--d' as string]: `${i * STEP}s` }} x="652" y="222" width="64" height="3" rx="1.5" fill="#35e08f" />)}
        {/* guests */}
        {GUESTS.map((g, i) => {
          const delay = `${i * STEP}s`
          return (
            <g key={i} className="sm-g" style={{ ['--d' as string]: delay, ['--i' as string]: i }}>
              <g className="sm-bob" style={{ animationDelay: `${i * 0.11}s` }}>
                {/* legs */}
                <rect x="-11" y={262 + g.h * 0.2} width="8" height={56 - g.h * 0.2} rx="4" fill="#243055" />
                <rect x="3" y={262 + g.h * 0.2} width="8" height={56 - g.h * 0.2} rx="4" fill="#243055" />
                {/* body */}
                <rect x="-19" y={196 + g.h * 0.4} width="38" height={72 - g.h * 0.4} rx="16" fill={g.shirt} />
                {/* head */}
                <circle cx="0" cy={176 + g.h * 0.4} r="17" fill={g.skin} />
                <path d={`M-17 ${174 + g.h * 0.4} a17 17 0 0 1 34 0 q-17 -10 -34 0`} fill={g.hair} />
                {/* ticket in hand, then badge on chest */}
                <g className="sm-ticket">
                  <rect x="14" y={206 + g.h * 0.4} width="22" height="28" rx="3" fill="#fff" />
                  <rect x="18" y={212 + g.h * 0.4} width="8" height="8" fill="#14213a" />
                  <rect x="28" y={212 + g.h * 0.4} width="4" height="4" fill="#14213a" />
                  <rect x="18" y={224 + g.h * 0.4} width="14" height="3" fill="#14213a" opacity=".5" />
                </g>
                <g className="sm-badge" style={{ transformOrigin: `0px ${224 + g.h * 0.4}px`, transformBox: 'view-box' }}>
                  <rect x="-10" y={214 + g.h * 0.4} width="20" height="24" rx="3" fill="#fff" />
                  <rect x="-10" y={214 + g.h * 0.4} width="20" height="6" rx="3" fill="url(#smdoor)" />
                  <rect x="-6" y={226 + g.h * 0.4} width="12" height="2.5" fill="#14213a" />
                  <rect x="-6" y={231 + g.h * 0.4} width="8" height="2.5" fill="#14213a" opacity=".5" />
                </g>
                {/* checked-in chip */}
                <g className="sm-chip">
                  <rect x="-44" y={132 + g.h * 0.4} width="88" height="24" rx="12" fill="#14a37f" />
                  <text x="0" y={148 + g.h * 0.4} textAnchor="middle" fill="#fff" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700">Checked in</text>
                </g>
              </g>
            </g>
          )
        })}
      </svg>
      <div className="sm-hud">
        <span className="sm-tag">Sample event · Door check-in</span>
        <span className="sm-count">In the room<b><span className="sm-col">{[0, 1, 2, 3, 4, 5, 6].map((n) => <span key={n}>{n}</span>)}</span></b></span>
      </div>
      <div className="sm-cap">Ticket, scan, badge, in. No queue at the desk.</div>
    </div>
  )
}
