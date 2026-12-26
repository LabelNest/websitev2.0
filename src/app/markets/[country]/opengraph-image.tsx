import { ImageResponse } from 'next/og'
import { getMarket } from '@/lib/markets'
import { fmt } from '@/lib/markets-shared'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const revalidate = 86400

export default async function Image({ params }: { params: Promise<{ country: string }> }) {
  const m = await getMarket((await params).country)
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0B1B3A', color: '#FFFFFF' }}>
        <div style={{ display: 'flex', fontSize: 30, color: '#B9C7E4' }}>NestLens by LabelNest</div>
        <div style={{ display: 'flex', fontSize: 72, marginTop: 24 }}>{m ? `${m.name} private markets` : 'Private markets'}</div>
        {m && <div style={{ display: 'flex', fontSize: 36, marginTop: 32, color: '#D5DEF2' }}>{`${fmt(m.funds)} funds · ${fmt(m.managers)} fund managers · ${fmt(m.companies)} companies`}</div>}
      </div>
    ),
    size,
  )
}
