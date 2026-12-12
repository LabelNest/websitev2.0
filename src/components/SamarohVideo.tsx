'use client'

import { useEffect, useRef, useState } from 'react'

// A short silent film that plays while it is on screen and pauses when it is not.
// Tap to pause or play. With reduced motion it waits for a tap.
export default function SamarohVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) v.play().catch(() => undefined)
      else v.pause()
    }, { threshold: 0.5 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  function toggle() {
    const v = ref.current
    if (!v) return
    if (v.paused) v.play().catch(() => undefined)
    else v.pause()
  }

  return (
    <div style={{ position: 'relative' }}>
      <video ref={ref} muted loop playsInline preload="metadata" poster={poster} aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onClick={toggle}
        style={{ display: 'block', width: '100%', aspectRatio: '4/5', objectFit: 'cover', background: '#0b1020', cursor: 'pointer' }}>
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? `Pause: ${label}` : `Play: ${label}`}
        style={{ position: 'absolute', right: 12, top: 48, width: 34, height: 34, borderRadius: '50%', border: '1px solid #ffffff55', background: '#0b1020b3', color: '#fff', cursor: 'pointer', fontSize: 14 }}>
        {playing ? '❚❚' : '▶'}
      </button>
    </div>
  )
}
