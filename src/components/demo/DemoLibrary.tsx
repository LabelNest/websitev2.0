'use client'
import { useState } from 'react'
import { KINDS, PRODUCTS, type PlayableVideo } from '@/lib/demos'
import { GUIDES } from '@/lib/guides'
import VideoCard from './VideoCard'

export default function DemoLibrary({ videos }: { videos: PlayableVideo[] }) {
  const [product, setProduct] = useState('')
  const [kind, setKind] = useState('')
  const [query, setQuery] = useState('')
  const name = (slug: string) => PRODUCTS.find((p) => p.slug === slug)?.name ?? slug
  // Search covers what the guide says each video shows, not just its title.
  const guideText = (slug: string) => Object.values(GUIDES).flat().filter((t) => t.video === slug).map((t) => `${t.title} ${t.steps.join(' ')}`).join(' ')
  const words = query.trim().toLowerCase()
  const shown = videos.filter((v) =>
    (!product || v.product === product) &&
    (!kind || v.kind === kind) &&
    (!words || `${v.title} ${v.summary} ${name(v.product)} ${v.chapters.map((c) => c[1]).join(' ')} ${guideText(v.slug)}`.toLowerCase().includes(words)))
  const chip = (label: string, value: string, current: string, set: (v: string) => void) => (
    <button key={label} type="button" className="dm-chip" aria-pressed={current === value} onClick={() => set(value)}>{label}</button>
  )
  return (
    <>
      <div style={{ display: 'grid', gap: 14, marginBottom: 32 }}>
        <input className="dm-search" type="search" placeholder="Search demos, for example capital calls" aria-label="Search demos" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="dm-chips" role="group" aria-label="Product">
          {chip('All products', '', product, setProduct)}
          {PRODUCTS.map((p) => chip(p.name, p.slug, product, setProduct))}
        </div>
        <div className="dm-chips" role="group" aria-label="Type of video">
          {chip('All types', '', kind, setKind)}
          {KINDS.map((k) => chip(k, k, kind, setKind))}
        </div>
      </div>
      {shown.length === 0
        ? <p className="ln-small">No demo matches. Try another product or word.</p>
        : <div className="dm-grid">{shown.map((v) => <VideoCard key={v.slug} video={v} productName={name(v.product)} />)}</div>}
    </>
  )
}
