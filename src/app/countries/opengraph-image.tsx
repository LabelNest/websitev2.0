import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Private markets by country'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0B1B3A', color: '#FFFFFF' }}>
        <div style={{ display: 'flex', fontSize: 30, color: '#B9C7E4' }}>NestLens by LabelNest</div>
        <div style={{ display: 'flex', fontSize: 72, marginTop: 24 }}>Private markets by country</div>
        <div style={{ display: 'flex', fontSize: 36, marginTop: 32, color: '#D5DEF2' }}>Funds · fund managers · investors · companies</div>
      </div>
    ),
    size,
  )
}
