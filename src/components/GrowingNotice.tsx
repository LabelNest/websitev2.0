// Shown on a review that is still in progress. Pure CSS animation, no image or script.
const BARS = [28, 46, 38, 64, 84, 104]

export default function GrowingNotice({ edition }: { edition: string }) {
  return (
    <div style={{ margin: '48px 0 8px', padding: '44px 28px 40px', border: '1px solid var(--border)', borderRadius: 18, textAlign: 'center', background: 'var(--surface, transparent)' }}>
      <style>{`
        @keyframes lnGrow { 0% { transform: scaleY(0.05); } 60% { transform: scaleY(1); } 100% { transform: scaleY(1); } }
        @keyframes lnPulse { 0%,100% { opacity: .25; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.15); } }
        .ln-bar { transform-box: fill-box; transform-origin: bottom; animation: lnGrow 3.2s cubic-bezier(.2,.8,.2,1) infinite; }
        .ln-dot { transform-box: fill-box; transform-origin: center; animation: lnPulse 1.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ln-bar, .ln-dot { animation: none; } }
      `}</style>
      <svg width="220" height="130" viewBox="0 0 220 130" role="img" aria-label="Bars growing: this year is still being written" style={{ display: 'block', margin: '0 auto 22px' }}>
        <line x1="8" y1="118" x2="212" y2="118" stroke="currentColor" strokeOpacity=".25" strokeWidth="1.5" />
        {BARS.map((h, i) => (
          <rect key={i} className="ln-bar" x={16 + i * 33} y={118 - h} width="22" height={h} rx="4" fill="#9A4B1F" fillOpacity={0.45 + i * 0.1} style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 14 }} aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className="ln-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: '#9A4B1F', animationDelay: `${i * 0.25}s` }} />)}
      </div>
      <h2 style={{ fontSize: 'clamp(22px,3vw,30px)', fontWeight: 800, letterSpacing: '-.02em', color: 'var(--text)', margin: '0 0 10px' }}>Wait for us to grow, and we will share.</h2>
      <p style={{ fontSize: 17.5, fontWeight: 700, color: 'var(--text)', maxWidth: 520, margin: '0 auto 12px', lineHeight: 1.5 }}>
        We are working towards making {edition.split(' · ')[0]} worth documenting.
      </p>
      <p style={{ fontSize: 16.5, lineHeight: 1.6, color: 'var(--text2)', maxWidth: 520, margin: '0 auto' }}>
        {edition.split(' · ')[0]} is still being lived. The full review, with the same eight sections as last year and the failures included, will be published here in December.
      </p>
    </div>
  )
}
