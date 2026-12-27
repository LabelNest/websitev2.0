'use client'
import { useEffect, useRef, useState } from 'react'
import { PRODUCTS, demoUrl, type PlayableVideo } from '@/lib/demos'
import type { GuideTask } from '@/lib/guides'
import CopyLink from '@/components/CopyLink'
import VideoCard from './VideoCard'
import { WATCHED_KEY, length } from './shared'

function readWatched(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(WATCHED_KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
  } catch { return [] }
}

export default function ProductDemo({ product, videos, others, tasks }: { product: string; videos: PlayableVideo[]; others: PlayableVideo[]; tasks: GuideTask[] }) {
  const [current, setCurrent] = useState(videos[0].slug)
  const [watched, setWatched] = useState<string[]>([])
  const player = useRef<HTMLVideoElement>(null)
  const seekTo = useRef<number | null>(null)
  const video = videos.find((v) => v.slug === current) ?? videos[0]

  // Read after mount so the server and first client render match.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('v')
    if (wanted && videos.some((v) => v.slug === wanted)) setCurrent(wanted)
    setWatched(readWatched())
  }, [videos])

  const open = (slug: string) => {
    setCurrent(slug)
    window.history.replaceState(null, '', `?v=${slug}`)
  }

  const jump = (slug: string, at: number) => {
    if (slug === current && player.current) {
      player.current.currentTime = at
      void player.current.play()
    } else {
      seekTo.current = at
      open(slug)
    }
    player.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const remember = () => {
    const next = [video.slug, ...readWatched().filter((s) => s !== video.slug)].slice(0, 30)
    try { localStorage.setItem(WATCHED_KEY, JSON.stringify(next)) } catch { /* storage blocked */ }
    setWatched(next)
  }

  // Related products first; things already watched move to the end.
  const also = [...others].sort((a, b) => Number(watched.includes(a.slug)) - Number(watched.includes(b.slug))).slice(0, 3)

  return (
    <>
      <div className="dm-stage">
        <div>
          <video
            key={video.slug}
            ref={player}
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            src={video.src}
            onPlay={remember}
            onLoadedMetadata={() => {
              if (seekTo.current === null || !player.current) return
              player.current.currentTime = seekTo.current
              seekTo.current = null
              void player.current.play()
            }}
            style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', background: '#000' }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14, alignItems: 'center', padding: '18px 0' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif),serif', fontWeight: 400, fontSize: 30, margin: '0 0 4px', color: 'var(--text)' }}>{video.title}</h2>
              <p className="ln-small" style={{ margin: 0 }}>{video.summary}</p>
            </div>
            <CopyLink text={`${demoUrl(product)}?v=${video.slug}`} label="Copy link to this video" copiedLabel="Link copied" variant="ghost" />
          </div>
        </div>
        <div>
          {videos.length > 1 && (
            <>
              <p className="dm-meta" style={{ margin: '0 0 8px' }}>Videos</p>
              <div className="dm-list" style={{ marginBottom: 24 }}>
                {videos.map((v) => (
                  <button key={v.slug} type="button" aria-current={v.slug === video.slug} onClick={() => open(v.slug)}>
                    <span>{v.title}</span><span>{length(v.seconds)}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          {video.chapters.length > 1 && (
            <>
              <p className="dm-meta" style={{ margin: '0 0 8px' }}>Chapters</p>
              <div className="dm-list" style={{ maxHeight: 340, overflowY: 'auto' }}>
                {video.chapters.map(([at, title]) => (
                  <button key={at} type="button" onClick={() => jump(video.slug, at)}>
                    <span>{title}</span><span>{length(at)}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {tasks.length > 0 && (
        <section id="guide" style={{ padding: '56px 0 0' }}>
          <p className="ln-eyebrow">Guide</p>
          <h2 style={{ fontFamily: 'var(--font-serif),serif', fontWeight: 400, fontSize: 38, margin: '6px 0 24px', color: 'var(--text)' }}>How to do it</h2>
          <div className="dm-guide">
            {tasks.map((t) => {
              const source = videos.find((v) => v.slug === t.video)
              const at = source?.chapters.find((c) => c[1] === t.chapter)?.[0]
              return (
                <details key={t.title}>
                  <summary>{t.title}</summary>
                  <ol>{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                  {source && at !== undefined && (
                    <button type="button" className="dm-chip" style={{ marginTop: 14 }} onClick={() => jump(source.slug, at)}>
                      Watch this part ({length(at)} in {source.title})
                    </button>
                  )}
                </details>
              )
            })}
          </div>
        </section>
      )}

      <section style={{ padding: '56px 0 0' }}>
        <p className="ln-eyebrow">People also watch</p>
        <div className="dm-grid" style={{ marginTop: 16 }}>
          {also.map((v) => <VideoCard key={v.slug} video={v} productName={PRODUCTS.find((p) => p.slug === v.product)?.name ?? v.product} />)}
        </div>
      </section>
    </>
  )
}
