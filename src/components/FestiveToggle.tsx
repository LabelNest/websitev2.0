'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { FESTIVE_EVENT, FESTIVE_PREF_KEY, festiveHiddenOn, festiveMode, festiveOn, prefersReducedMotion, readFestivePref, saveFestivePref, type FestiveMode, type FestivePref } from '@/lib/festive'

// Where the festive theme stands on this page. `ready` is false until the browser has been read,
// so nothing festive is drawn on the server or before the visitor's choice is known (no flash of the wrong look).
export function useFestive() {
  const path = usePathname() ?? ''
  const [s, setS] = useState<{ ready: boolean; mode: FestiveMode | null; pref: FestivePref | null; reduced: boolean }>({ ready: false, mode: null, pref: null, reduced: false })

  useEffect(() => {
    const read = () => setS({ ready: true, mode: festiveMode(Date.now()), pref: readFestivePref(), reduced: prefersReducedMotion() })
    const t = setTimeout(read, 0)
    const onStorage = (e: StorageEvent) => { if (e.key === FESTIVE_PREF_KEY) read() }
    const onChange = (e: Event) => {
      const pref = (e as CustomEvent<FestivePref>).detail
      setS((cur) => ({ ...cur, ready: true, pref }))
    }
    window.addEventListener(FESTIVE_EVENT, onChange)
    window.addEventListener('storage', onStorage)
    let mq: MediaQueryList | null = null
    try { mq = window.matchMedia('(prefers-reduced-motion: reduce)'); mq.addEventListener('change', read) } catch { /* old browser */ }
    return () => {
      clearTimeout(t)
      window.removeEventListener(FESTIVE_EVENT, onChange)
      window.removeEventListener('storage', onStorage)
      mq?.removeEventListener('change', read)
    }
  }, [])

  const on = s.ready && !!s.mode && festiveOn(path, s.pref, s.reduced)
  return { ...s, path, on, set: (next: boolean) => saveFestivePref(next ? 'on' : 'off') }
}

const CSS = `
.fxt{display:inline-flex;align-items:center;gap:8px;background:none;border:0;padding:6px 0;cursor:pointer;font:500 13.5px var(--font-sans),system-ui,sans-serif;color:var(--text2);white-space:nowrap}
.fxt:hover{color:var(--text)}
.fxt:focus-visible{outline:2px solid var(--text);outline-offset:4px;border-radius:2px}
.fxt-track{position:relative;width:30px;height:17px;border-radius:999px;background:var(--bord2,#c9c4b8);transition:background .2s}
.fxt-track::after{content:'';position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .2s}
.fxt[aria-checked="true"] .fxt-track{background:#1f7a3f}
.fxt[aria-checked="true"] .fxt-track::after{transform:translateX(13px)}
@media (max-width:640px){.fxt-label{display:none}}
@media (prefers-reduced-motion:reduce){.fxt-track,.fxt-track::after{transition:none}}
`

// The header switch. Shown only while the festive theme runs (8 Dec to 7 Jan) and on pages it can decorate.
export default function FestiveToggle() {
  const f = useFestive()
  if (!f.ready || !f.mode || festiveHiddenOn(f.path)) return null
  const name = f.mode === 'ny' ? 'New Year theme' : 'Festive theme'
  return (
    <>
      <style>{CSS}</style>
      <button type="button" role="switch" aria-checked={f.on} aria-label={name} title={f.on ? `Turn off the ${name.toLowerCase()}` : `Turn on the ${name.toLowerCase()}`} className="fxt" onClick={() => f.set(!f.on)}>
        <span aria-hidden="true">{f.mode === 'ny' ? '✨' : '🎄'}</span>
        <span className="fxt-label">{name}</span>
        <span className="fxt-track" aria-hidden="true" />
      </button>
    </>
  )
}
