'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { parseValue } from '@/lib/statsFormat'

// Thin pinned band above the nav with the headline numbers typed in /admin/stats. Count-up on first load; reduced-motion shows final values.
// It sets --strip-h so the fixed nav and page padding move down by exactly its height. Nothing renders when there are no numbers.
export interface StripItem { label: string; value: string }

export default function StatsStrip({ items }: { items: StripItem[] }) {
  const path = usePathname() || ''
  const [t, setT] = useState(1)
  useEffect(() => {
    if (!items.length || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, start = 0
    setT(0)
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min(1, (ts - start) / 1600)
      setT(1 - Math.pow(1 - p, 3))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [items])
  if (!items.length || path.startsWith('/admin')) return null
  const shown = (v: string) => {
    const p = parseValue(v)
    if (p.num === null) return v
    const n = p.num * t
    const txt = p.dec ? n.toFixed(p.dec) : Math.round(n).toLocaleString('en-IN')
    return p.pre + txt + p.suf
  }
  return (
    <div className="ss-bar" role="region" aria-label="LabelNest in numbers">
      <style>{`:root{--strip-h:40px}.ss-bar{position:fixed;top:0;left:0;right:0;height:40px;z-index:310;background:var(--night,#0E1B2E);color:var(--onnight,#EDEAE0);display:flex;align-items:center;gap:20px;padding:0 20px;font:400 13px var(--font-sans),system-ui,sans-serif}
.ss-list{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:26px;overflow-x:auto;white-space:nowrap;scrollbar-width:none}.ss-list::-webkit-scrollbar{display:none}
.ss-it{display:flex;align-items:baseline;gap:7px;flex:0 0 auto}.ss-it b{font-weight:600;font-size:15px;color:#fff;font-variant-numeric:tabular-nums}.ss-it span{color:var(--mutenight,#B9BFCB)}
.ss-more{flex:0 0 auto;color:#C9A15A;text-decoration:none;font-weight:600}.ss-more:hover{text-decoration:underline;text-underline-offset:3px}
@media(max-width:640px){.ss-bar{padding:0 14px;gap:12px}.ss-more{display:none}}`}</style>
      <div className="ss-list">
        {items.map((it) => (
          <div className="ss-it" key={it.label}><b>{shown(it.value)}</b><span>{it.label}</span></div>
        ))}
      </div>
      <Link className="ss-more" href="/numbers">All numbers →</Link>
    </div>
  )
}
