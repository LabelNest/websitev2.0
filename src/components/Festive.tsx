'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Christmas and New Year dressing, switched on and off by date (IST) so nothing needs removing later:
//   8 Dec 2026 - 31 Dec 2026: Christmas (pine garland with lights and swinging baubles, snowflakes, lit trees, Santa's sleigh)
//   1 Jan 2027 - 7 Jan 2027: New Year (gold garland, sparkles, "Happy 2027")   After that: nothing.
// Decoration never takes a click (pointer-events none), sits below dialogs, and stands still for reduced motion.
// `top` is the height of a fixed header the garland should hang under (the site's nav is 64px); `gift` adds a link to /gift in the strip.
const FROM = Date.parse('2026-12-08T00:00:00+05:30')
const XMAS_UNTIL = Date.parse('2027-01-01T00:00:00+05:30')
const TO = Date.parse('2027-01-08T00:00:00+05:30')
// Pages people read (announcements, press) get no dressing at all: snow, the banner and the garland would sit over the text.
const HIDE_ON = ['/gift', '/admin', '/unsubscribe', '/announcements']

const XMAS_FLAKES = ['❄', '❅', '❆']
const NY_FLAKES = ['✦', '✧', '✨']
const FLAKES = Array.from({ length: 34 }, (_, i) => {
  const layer = i % 3
  return {
    left: (i * 61) % 100, glyph: i % 3, size: [11, 15, 22][layer] + ((i * 7) % 4),
    dur: [24, 16, 11][layer] + ((i * 5) % 6), delay: -((i * 3) % 24),
    sway: 14 + ((i * 11) % 26), swayDur: 3 + ((i * 7) % 4), spin: 5 + ((i * 3) % 7),
    op: [0.6, 0.85, 1][layer], blur: layer === 2 ? 0.8 : 0,
  }
})
// Hung at the two edges only, short, so the garland never sits over what a page puts in the middle (banners, headings).
const BAUBLES = [
  { left: 3, drop: 14, c: '#d62839', s: 15 }, { left: 10, drop: 8, c: '#f2b632', s: 13 }, { left: 17, drop: 14, c: '#2a6fdb', s: 15 },
  { left: 83, drop: 14, c: '#2a6fdb', s: 15 }, { left: 90, drop: 8, c: '#f2b632', s: 13 }, { left: 97, drop: 14, c: '#d62839', s: 15 },
]
const BULBS = Array.from({ length: 24 }, (_, i) => {
  const swag = Math.floor(i / 3), t = [0.2, 0.5, 0.8][i % 3]
  const x = (swag + t) * 12.5, y = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * 22 + t * t * 4
  return { x, y, c: ['#ffd166', '#ff6fb1', '#3be8b0', '#7aa7ff'][i % 4], d: (i % 5) * 0.35 }
})

export default function Festive({ top = 64, gift = true }: { top?: number; gift?: boolean }) {
  const path = usePathname() ?? ''
  const [mode, setMode] = useState<'xmas' | 'ny' | null>(null)
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      const now = Date.now()
      setMode(now < FROM || now >= TO ? null : now < XMAS_UNTIL ? 'xmas' : 'ny')
      try { setClosed(sessionStorage.getItem('festive-closed') === '1') } catch { /* private mode */ }
    }, 0)
    return () => clearTimeout(t)
  }, [])

  if (!mode || HIDE_ON.some(p => path === p || path.startsWith(`${p}/`))) return null
  const ny = mode === 'ny'
  return (
    <div className={`fx ${ny ? 'ny' : ''}`} style={{ ['--fx-top' as string]: `${top}px` }} aria-hidden={false}>
      <style>{CSS}</style>

      <div className="fx-garland" aria-hidden="true">
        <svg viewBox="0 0 1000 24" preserveAspectRatio="none">
          <path d="M0,4 Q62,22 125,4 Q187,22 250,4 Q312,22 375,4 Q437,22 500,4 Q562,22 625,4 Q687,22 750,4 Q812,22 875,4 Q937,22 1000,4" className="rope" />
          <path d="M0,4 Q62,22 125,4 Q187,22 250,4 Q312,22 375,4 Q437,22 500,4 Q562,22 625,4 Q687,22 750,4 Q812,22 875,4 Q937,22 1000,4" className="needles" />
        </svg>
        {BULBS.map((b, i) => <i key={i} className="bulb" style={{ left: `${b.x}%`, top: b.y + 3, background: b.c, color: b.c, animationDelay: `${b.d}s` }} />)}
        {BAUBLES.map((b, i) => (
          <span key={i} className="hang" style={{ left: `${b.left}%`, animationDelay: `${i * -0.7}s` }}>
            <u style={{ height: b.drop }} />
            <b style={{ width: b.s, height: b.s, background: ny ? (i % 2 ? '#f2b632' : '#d9dde8') : `radial-gradient(circle at 32% 30%, #fff9 0 12%, ${b.c} 40%, #0006 120%)` }} />
          </span>
        ))}
      </div>

      {!closed && (
        <div className="fx-strip" role="note">
          <span className="fx-text">
            {ny
              ? <>🎆 Happy New Year from all of us at LabelNest. Here is to 2027.</>
              : gift
                ? <>🎄 Merry Christmas from LabelNest. A year-end gift is waiting for you. <Link href="/gift">Open it →</Link></>
                : <>🎄 Merry Christmas and happy holidays from the LabelNest team.</>}
          </span>
          <button className="fx-x" aria-label="Close" onClick={() => { setClosed(true); try { sessionStorage.setItem('festive-closed', '1') } catch { /* private mode */ } }}>×</button>
        </div>
      )}

      <div className="fx-snow" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <span key={i} style={{ left: `${f.left}%`, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}>
            <i style={{ fontSize: f.size, opacity: f.op, filter: f.blur ? `blur(${f.blur}px)` : undefined, animationDuration: `${f.swayDur}s, ${f.spin}s`, ['--sw' as string]: `${f.sway}px` }}>
              {(ny ? NY_FLAKES : XMAS_FLAKES)[f.glyph]}
            </i>
          </span>
        ))}
      </div>

      {!ny && <div className="fx-sleigh" aria-hidden="true">🦌🦌🛷🎅</div>}

      <div className="fx-ground" aria-hidden="true">
        <div className="bank" />
        {!ny && [{ side: 'l', h: 120 }, { side: 'r', h: 96 }].map(t => (
          <svg key={t.side} className={`tree ${t.side}`} viewBox="0 0 100 130" height={t.h}>
            <rect x="44" y="108" width="12" height="20" fill="#6b4226" />
            <polygon points="50,10 82,52 18,52" fill="#1f7a3f" /><polygon points="50,34 90,84 10,84" fill="#17803f" /><polygon points="50,60 96,114 4,114" fill="#136b35" />
            <polygon points="50,0 54,9 63,10 56,16 58,25 50,20 42,25 44,16 37,10 46,9" fill="#ffd166" />
            {[[40,42,'#ff6fb1'],[60,70,'#ffd166'],[28,92,'#7aa7ff'],[70,100,'#ff6fb1'],[50,84,'#3be8b0'],[44,60,'#ffd166'],[66,48,'#7aa7ff']].map(([x, y, c], j) => (
              <circle key={j} cx={x as number} cy={y as number} r="3.4" fill={c as string} className="tl" style={{ animationDelay: `${j * 0.3}s` }} />
            ))}
          </svg>
        ))}
      </div>
    </div>
  )
}

const CSS = `
.fx{position:fixed;inset:0;pointer-events:none;z-index:280}
.fx *{pointer-events:none}
.fx-garland{position:absolute;left:0;right:0;top:calc(var(--fx-top) - 9px);height:24px}
.fx-garland svg{position:absolute;inset:0;width:100%;height:24px;overflow:visible}
.fx-garland .rope{fill:none;stroke:#1b5e32;stroke-width:6;stroke-linecap:round;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.fx-garland .needles{fill:none;stroke:#3fa863;stroke-width:3.5;stroke-dasharray:2 3;stroke-linecap:round}
.fx.ny .rope{stroke:#8a6a14}.fx.ny .needles{stroke:#f2c94c}
.bulb{position:absolute;width:7px;height:9px;margin-left:-3px;border-radius:50% 50% 55% 55%;box-shadow:0 0 8px 2px currentColor;animation:fx-tw 1.6s ease-in-out infinite alternate}
@keyframes fx-tw{0%{opacity:.45;transform:scale(.85)}100%{opacity:1;transform:scale(1.1)}}
.hang{position:absolute;top:4px;display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;animation:fx-swing 3.6s ease-in-out infinite alternate;margin-left:-10px}
.hang u{display:block;width:1.5px;background:rgba(80,80,80,.55)}
.hang b{display:block;border-radius:50%;box-shadow:0 3px 6px rgba(0,0,0,.3)}
@keyframes fx-swing{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.fx-strip{position:absolute;bottom:30px;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px);display:flex;align-items:center;gap:10px;padding:8px 36px 8px 18px;border-radius:999px;background:linear-gradient(135deg,#8f1d24,#b3202a);color:#fff;font:italic 500 15px/1.35 var(--font-serif),Georgia,serif;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.28);border:3px solid transparent;background-clip:padding-box;outline:3px dashed rgba(255,255,255,.55);outline-offset:-6px;pointer-events:auto}
.fx-strip *{pointer-events:auto}
.fx.ny .fx-strip{background:linear-gradient(135deg,#101a3f,#27337a);outline-color:rgba(242,201,76,.7)}
.fx-strip a{color:#ffd166;font-style:normal;font-weight:600;text-decoration:underline;text-underline-offset:3px;margin-left:6px;white-space:nowrap}
.fx-x{position:absolute;right:12px;top:6px;background:none;border:0;color:#fff;font-size:20px;line-height:1;cursor:pointer;opacity:.75}.fx-x:hover{opacity:1}
.fx-snow{position:absolute;inset:0;overflow:hidden}
.fx-snow span{position:absolute;top:-30px;animation:fx-fall linear infinite}
.fx-snow i{display:block;font-style:normal;line-height:1;color:#fff;text-shadow:0 0 3px rgba(70,110,200,.95),0 0 9px rgba(120,160,235,.8);animation:fx-sway ease-in-out infinite alternate,fx-spin linear infinite}
.fx.ny .fx-snow i{color:#ffe29a;text-shadow:0 0 8px rgba(255,190,60,.95)}
@keyframes fx-fall{to{transform:translateY(106vh)}}
@keyframes fx-sway{from{margin-left:calc(var(--sw) * -1)}to{margin-left:var(--sw)}}
@keyframes fx-spin{to{rotate:360deg}}
.fx-sleigh{position:absolute;top:calc(var(--fx-top) + 44px);left:0;font-size:26px;white-space:nowrap;animation:fx-fly 70s linear infinite;filter:drop-shadow(0 3px 3px rgba(0,0,0,.25))}
@keyframes fx-fly{0%{transform:translateX(-160px)}22%{transform:translateX(calc(100vw + 40px))}100%{transform:translateX(calc(100vw + 40px))}}
.fx-ground{position:absolute;left:0;right:0;bottom:0;height:0}
.fx-ground .bank{position:absolute;left:-2%;right:-2%;bottom:0;height:22px;background:radial-gradient(60px 22px at 30px 22px,#fff 98%,transparent) 0 0/120px 22px repeat-x;filter:drop-shadow(0 -2px 4px rgba(60,90,160,.35))}
.fx-ground .tree{position:absolute;bottom:10px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.3))}.fx-ground .tree.l{left:10px}.fx-ground .tree.r{right:78px}
.tl{animation:fx-tw 1.2s ease-in-out infinite alternate}
@media(max-width:700px){.fx-strip{font-size:13px;padding:6px 30px 6px 14px;bottom:16px}.fx-ground .tree{display:none}.fx-sleigh{display:none}}
@media print{.fx{display:none !important}}
@media(prefers-reduced-motion:reduce){.fx-snow,.fx-sleigh{display:none}.hang,.bulb,.tl{animation:none}}
`
