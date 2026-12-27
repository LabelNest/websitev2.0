import Link from 'next/link'
import type { PlayableVideo } from '@/lib/demos'
import { length } from './shared'

export default function VideoCard({ video, productName }: { video: PlayableVideo; productName: string }) {
  return (
    <Link className="dm-card" href={`/demo/${video.product}?v=${video.slug}`}>
      <div className="dm-thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={video.poster} alt="" loading="lazy" />
        <span className="dm-time">{length(video.seconds)}</span>
      </div>
      <div style={{ padding: '16px 18px 20px' }}>
        <span className="dm-meta">{productName} · {video.kind}</span>
        <b>{video.title}</b>
        <span style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>{video.summary}</span>
      </div>
    </Link>
  )
}
