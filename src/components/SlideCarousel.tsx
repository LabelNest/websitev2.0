'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

// A swipeable row of slides: scroll-snap, arrow buttons, dots, and a caption under each slide.
// The slides arrive already rendered (server components), so this file only handles movement.

export interface Slide { node: ReactNode; title: string; text: string }

const CSS = `
.sc{position:relative}
.sc-track{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:4px 2px 6px;outline:none}
.sc-track::-webkit-scrollbar{display:none}
.sc-slide{flex:0 0 min(100%,880px);scroll-snap-align:start;min-width:0}
.sc-frame{border:1px solid var(--bord2);box-shadow:0 30px 60px -34px rgba(14,27,46,.35);background:#fff;line-height:0;overflow:hidden}
.sc-cap{padding:16px 2px 0}
.sc-cap b{display:block;font-family:var(--font-serif),serif;font-weight:400;font-size:24px;line-height:1.15;color:var(--text);margin-bottom:6px}
.sc-cap span{font-size:16px;line-height:1.6;color:var(--text2)}
.sc-bar{display:flex;align-items:center;gap:14px;margin-top:20px}
.sc-btn{width:42px;height:42px;border:1px solid var(--bord2);background:var(--surface);color:var(--text);font-size:18px;cursor:pointer;display:grid;place-items:center}
.sc-btn:hover:not(:disabled){background:var(--text);color:var(--bg)}
.sc-btn:disabled{opacity:.35;cursor:default}
.sc-dots{display:flex;gap:8px;margin-left:auto}
.sc-dot{width:30px;height:4px;background:var(--bord2);border:0;padding:0;cursor:pointer}
.sc-dot.on{background:var(--text)}
.sc-count{font:600 12px var(--font-sans),sans-serif;letter-spacing:.12em;color:var(--text3)}
`

export default function SlideCarousel({ slides, label }: { slides: Slide[]; label: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)

  const go = useCallback((n: number) => {
    const el = track.current
    if (!el) return
    const kids = Array.from(el.children) as HTMLElement[]
    const to = Math.max(0, Math.min(kids.length - 1, n))
    el.scrollTo({ left: kids[to].offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const kids = Array.from(el.children) as HTMLElement[]
      let best = 0, d = Infinity
      kids.forEach((k, n) => { const x = Math.abs(k.offsetLeft - el.offsetLeft - el.scrollLeft); if (x < d) { d = x; best = n } })
      setI(best)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="sc" role="region" aria-roledescription="carousel" aria-label={label}>
      <style>{CSS}</style>
      <div
        className="sc-track" ref={track} tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) } }}
      >
        {slides.map((s, n) => (
          <div className="sc-slide" key={s.title} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${slides.length}: ${s.title}`}>
            <div className="sc-frame">{s.node}</div>
            <div className="sc-cap"><b>{s.title}</b><span>{s.text}</span></div>
          </div>
        ))}
      </div>
      <div className="sc-bar">
        <button type="button" className="sc-btn" aria-label="Previous slide" disabled={i === 0} onClick={() => go(i - 1)}>←</button>
        <button type="button" className="sc-btn" aria-label="Next slide" disabled={i === slides.length - 1} onClick={() => go(i + 1)}>→</button>
        <span className="sc-count">{i + 1} / {slides.length}</span>
        <div className="sc-dots">{slides.map((s, n) => <button key={s.title} type="button" className={'sc-dot' + (n === i ? ' on' : '')} aria-label={`Go to slide ${n + 1}`} onClick={() => go(n)} />)}</div>
      </div>
    </div>
  )
}
