'use client'
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

// Full-screen festive canvas: falling snow all the time, plus confetti and fireworks when celebrate() is called.
// One requestAnimationFrame loop, paused while the tab is hidden, light on phones, and silent for people who ask for reduced motion.

export interface SceneHandle { celebrate: () => void }

interface Flake { x: number; y: number; r: number; vy: number; vx: number; ph: number }
interface Bit { x: number; y: number; vx: number; vy: number; w: number; h: number; rot: number; vr: number; color: string; life: number }
interface Rocket { x: number; y: number; vy: number; tx: number; ty: number; color: string }
interface Spark { x: number; y: number; vx: number; vy: number; color: string; life: number; max: number }

const COLORS = ['#ffd166', '#ef476f', '#06d6a0', '#4cc9f0', '#f8f9fa', '#c77dff', '#ff9f1c']

const GiftScene = forwardRef<SceneHandle>(function GiftScene(_props, ref) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const burst = useRef<() => void>(() => {})

  useImperativeHandle(ref, () => ({ celebrate: () => burst.current() }))

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, raf = 0, last = 0, alive = true
    const flakes: Flake[] = []
    let bits: Bit[] = []
    let rockets: Rocket[] = []
    let sparks: Spark[] = []

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      el.width = w * dpr; el.height = h * dpr
      el.style.width = w + 'px'; el.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const want = calm ? 0 : Math.min(140, Math.floor(w / 9))
      while (flakes.length < want) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.6, vy: 18 + Math.random() * 38, vx: -8 + Math.random() * 16, ph: Math.random() * 6.28 })
      flakes.length = want
    }
    size()

    const confetti = (n: number) => {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6
        const s = 380 + Math.random() * 520
        bits.push({ x: w / 2, y: h * 0.55, vx: Math.cos(a) * s, vy: Math.sin(a) * s, w: 5 + Math.random() * 6, h: 8 + Math.random() * 8, rot: Math.random() * 6.28, vr: -9 + Math.random() * 18, color: COLORS[(Math.random() * COLORS.length) | 0], life: 4 + Math.random() * 2 })
      }
    }
    const rocket = (delay: number) => {
      window.setTimeout(() => {
        if (!alive) return
        rockets.push({ x: w * (0.15 + Math.random() * 0.7), y: h, vy: -(520 + Math.random() * 160), tx: 0, ty: h * (0.14 + Math.random() * 0.28), color: COLORS[(Math.random() * COLORS.length) | 0] })
      }, delay)
    }
    const explode = (x: number, y: number, color: string) => {
      const n = w < 600 ? 46 : 78
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + Math.random() * 0.2
        const s = 90 + Math.random() * 190
        sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, color: Math.random() < 0.25 ? '#ffffff' : color, life: 0, max: 1.1 + Math.random() * 0.9 })
      }
    }
    burst.current = () => {
      if (calm) return
      confetti(w < 600 ? 90 : 160)
      for (let i = 0; i < 6; i++) rocket(i * 380)
    }

    const frame = (t: number) => {
      if (!alive) return
      const dt = Math.min((t - last) / 1000 || 0.016, 0.05)
      last = t
      ctx.clearRect(0, 0, w, h)

      ctx.fillStyle = 'rgba(255,255,255,.85)'
      for (const f of flakes) {
        f.y += f.vy * dt; f.x += (f.vx + Math.sin(t / 1400 + f.ph) * 10) * dt
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w }
        if (f.x > w + 4) f.x = -4
        if (f.x < -4) f.x = w + 4
        ctx.globalAlpha = 0.35 + f.r / 5
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill()
      }
      ctx.globalAlpha = 1

      rockets = rockets.filter(r => {
        r.y += r.vy * dt
        ctx.fillStyle = r.color; ctx.fillRect(r.x - 1.5, r.y, 3, 14)
        if (r.y <= r.ty) { explode(r.x, r.y, r.color); return false }
        return true
      })
      sparks = sparks.filter(s => {
        s.life += dt
        if (s.life > s.max) return false
        s.vy += 120 * dt; s.vx *= 0.985; s.x += s.vx * dt; s.y += s.vy * dt
        ctx.globalAlpha = 1 - s.life / s.max
        ctx.fillStyle = s.color; ctx.beginPath(); ctx.arc(s.x, s.y, 2.2, 0, 6.283); ctx.fill()
        return true
      })
      ctx.globalAlpha = 1
      bits = bits.filter(b => {
        b.life -= dt
        if (b.life <= 0 || b.y > h + 20) return false
        b.vy += 900 * dt; b.vx *= 0.992; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.fillStyle = b.color
        ctx.globalAlpha = Math.min(1, b.life); ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore()
        return true
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && alive) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', size)
    if (!calm) raf = requestAnimationFrame(frame)
    return () => { alive = false; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', size) }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5 }} />
})

export default GiftScene
