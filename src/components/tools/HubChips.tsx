'use client'
import { useCallback, useEffect, useState } from 'react'

export interface Chip { id: string; label: string }

// Selector chips for the hub. The page is rendered in full on the server (search engines and visitors without
// JavaScript see every tool); this only hides the cards and sections that do not match what the visitor picked.
export default function HubChips({ who, goals, rootId }: { who: Chip[]; goals: Chip[]; rootId: string }) {
  const [w, setW] = useState('')
  const [g, setG] = useState('')
  const [shown, setShown] = useState<number | null>(null)

  const apply = useCallback((wv: string, gv: string) => {
    const root = document.getElementById(rootId)
    if (!root) return
    let total = 0
    root.querySelectorAll<HTMLElement>('[data-block]').forEach((block) => {
      const blockOk = !wv || block.dataset.block === wv
      let visible = 0
      block.querySelectorAll<HTMLElement>('[data-card]').forEach((card) => {
        const goals = (card.dataset.goals ?? '').split(' ')
        const ok = blockOk && (!gv || goals.includes(gv))
        card.hidden = !ok
        if (ok) visible++
      })
      block.hidden = visible === 0
      total += visible
    })
    setShown(wv || gv ? total : null)
  }, [rootId])

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const wv = who.some((c) => c.id === p.get('for')) ? p.get('for')! : ''
    const gv = goals.some((c) => c.id === p.get('goal')) ? p.get('goal')! : ''
    setW(wv); setG(gv); apply(wv, gv)
  }, [apply, who, goals])

  const pick = (kind: 'for' | 'goal', id: string) => {
    const nw = kind === 'for' ? (w === id ? '' : id) : w
    const ng = kind === 'goal' ? (g === id ? '' : id) : g
    setW(nw); setG(ng); apply(nw, ng)
    const p = new URLSearchParams(window.location.search)
    nw ? p.set('for', nw) : p.delete('for'); ng ? p.set('goal', ng) : p.delete('goal')
    const q = p.toString()
    window.history.replaceState(null, '', window.location.pathname + (q ? `?${q}` : ''))
    window.dispatchEvent(new CustomEvent('tools:chip', { detail: { kind, id } }))
  }
  const clear = () => { setW(''); setG(''); apply('', ''); const p = new URLSearchParams(window.location.search); p.delete('for'); p.delete('goal'); const q = p.toString(); window.history.replaceState(null, '', window.location.pathname + (q ? `?${q}` : '')) }

  return (
    <div className="tlx-chips" aria-label="Choose your tools">
      <div className="tlx-chiprow"><span className="tlx-chiplabel">I am a</span>
        {who.map((c) => <button key={c.id} type="button" className={`tlx-chip${w === c.id ? ' on' : ''}`} aria-pressed={w === c.id} onClick={() => pick('for', c.id)}>{c.label}</button>)}
      </div>
      <div className="tlx-chiprow"><span className="tlx-chiplabel">I want to</span>
        {goals.map((c) => <button key={c.id} type="button" className={`tlx-chip${g === c.id ? ' on' : ''}`} aria-pressed={g === c.id} onClick={() => pick('goal', c.id)}>{c.label}</button>)}
      </div>
      {shown !== null && (
        <p className="tlx-chipnote" role="status">
          {shown === 0 ? 'No tool matches that mix yet. ' : `${shown} ${shown === 1 ? 'tool matches' : 'tools match'}. `}
          <button type="button" className="tlx-chipclear" onClick={clear}>Show all tools</button>
        </p>
      )}
    </div>
  )
}
