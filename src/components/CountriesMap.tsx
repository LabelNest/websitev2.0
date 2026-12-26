import Link from 'next/link'
import { getCountries } from '@/lib/markets'
import { fmt, isIndexable } from '@/lib/markets-shared'

// [longitude, latitude] of each country's marker.
const AT: Record<string, [number, number]> = {
  'United States': [-98, 39], Canada: [-106, 57], Mexico: [-102, 23], 'Cayman Islands': [-81, 19], Colombia: [-74, 4], Brazil: [-51, -10], Chile: [-71, -33],
  'United Kingdom': [-2, 54], Ireland: [-8, 53], France: [2, 46], Spain: [-4, 40], Portugal: [-9, 39], Germany: [10, 51], Netherlands: [5, 53], Belgium: [4, 50], Luxembourg: [6, 49],
  Switzerland: [8, 46], Austria: [14, 47], Italy: [12, 42], Poland: [19, 52], Denmark: [9, 56], Norway: [9, 62], Sweden: [16, 61], Finland: [26, 63], Estonia: [26, 59],
  Turkey: [35, 39], Israel: [35, 31], Egypt: [30, 27], 'United Arab Emirates': [54, 24], Nigeria: [8, 9], Kenya: [38, 0], 'South Africa': [25, -29],
  India: [79, 22], China: [104, 35], 'Hong Kong': [114, 22], Japan: [139, 36], 'South Korea': [128, 36], Singapore: [104, 1], Malaysia: [102, 4], Indonesia: [115, -3], Australia: [134, -25],
}

// Rough landmass outlines, only used to shape the dotted background.
const LAND: [number, number][][] = [
  [[-168, 66], [-140, 70], [-95, 72], [-60, 60], [-52, 47], [-75, 35], [-81, 25], [-97, 26], [-87, 16], [-79, 9], [-105, 20], [-117, 32], [-124, 48], [-135, 58], [-165, 55]],
  [[-55, 60], [-20, 70], [-20, 82], [-60, 82]],
  [[-80, 9], [-60, 11], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-74, -45], [-70, -18], [-81, -5]],
  [[-10, 36], [-9, 44], [-2, 49], [5, 58], [12, 66], [28, 71], [45, 68], [40, 46], [28, 41], [22, 37], [15, 40], [3, 43]],
  [[-10, 52], [-5, 59], [2, 52], [-6, 50]],
  [[-17, 15], [-10, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -5], [35, -25], [20, -35], [12, -17], [9, 4], [-8, 4]],
  [[28, 41], [40, 46], [45, 68], [90, 76], [140, 73], [180, 66], [160, 58], [140, 52], [127, 39], [122, 30], [108, 20], [104, 10], [98, 8], [92, 22], [80, 8], [72, 20], [60, 25], [52, 24], [58, 17], [43, 13], [35, 30]],
  [[130, 31], [141, 36], [145, 44], [140, 45], [131, 34]],
  [[95, 5], [119, 6], [141, -3], [150, -8], [130, -8], [105, -7]],
  [[114, -22], [131, -12], [142, -11], [153, -27], [146, -39], [130, -32], [115, -34]],
]

const W = 1000
const H = 470
const x = (lon: number) => ((lon + 170) / 355) * W
const y = (lat: number) => ((80 - lat) / 140) * H

function onLand(lon: number, lat: number): boolean {
  return LAND.some((poly) => {
    let inside = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [ax, ay] = poly[i]
      const [bx, by] = poly[j]
      if (ay > lat !== by > lat && lon < ((bx - ax) * (lat - ay)) / (by - ay) + ax) inside = !inside
    }
    return inside
  })
}

// One path for all background dots keeps the page light.
const DOTS = (() => {
  let d = ''
  for (let lat = 78; lat >= -56; lat -= 3.4) {
    for (let lon = -168; lon <= 180; lon += 3.4) {
      if (onLand(lon, lat)) d += `M${x(lon).toFixed(1)} ${y(lat).toFixed(1)}h.01`
    }
  }
  return d
})()

const CSS = `
.cm{background:var(--night);color:var(--onnight);padding:40px 0 34px}
.cm-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:18px}
.cm-new{display:inline-block;background:#FBBF24;color:#111827;font:800 12px var(--font-sans),sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:4px 10px;border-radius:99px}
.cm h2{font-family:var(--font-serif),serif;font-weight:400;font-size:clamp(28px,3.6vw,44px);line-height:1.1;margin:10px 0 6px;color:var(--onnight)}
.cm p{margin:0;color:var(--mutenight)}
.cm-cta{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;background:#FBBF24;color:#111827;font-weight:800;text-decoration:none;border-radius:2px;animation:cm-glow 2.4s ease-in-out infinite}
.cm svg{display:block;width:100%;max-width:880px;height:auto;margin:14px auto 0}
.cm-land{stroke:#4B6384;stroke-width:4;stroke-linecap:round;fill:none;opacity:.6}
.cm-dot{fill:#FBBF24}
.cm-ring{fill:none;stroke:#FBBF24;stroke-width:1.5;transform-box:fill-box;transform-origin:center;animation:cm-ping 2.8s ease-out infinite}
.cm a text{opacity:0;fill:#fff;font:700 13px var(--font-sans),sans-serif;paint-order:stroke;stroke:#0E1A2B;stroke-width:4px;transition:opacity .15s;pointer-events:none}
.cm a:hover text,.cm a:focus-visible text{opacity:1}
.cm a:hover .cm-dot,.cm a:focus-visible .cm-dot{fill:#fff}
.cm-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:14px}
.cm-chips a{border:1px solid #3A4C6B;border-radius:99px;padding:8px 14px;color:var(--onnight);text-decoration:none;font-size:14px}
.cm-chips a:hover{border-color:#FBBF24}
.cm-chips b{color:#FBBF24;margin-left:6px}
@keyframes cm-ping{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.6);opacity:0}}
@keyframes cm-glow{0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,.6)}50%{box-shadow:0 0 0 10px rgba(251,191,36,0)}}
@media (prefers-reduced-motion:reduce){.cm-ring,.cm-cta{animation:none}}
`

export default async function CountriesMap() {
  const countries = (await getCountries().catch(() => [])).filter((c) => isIndexable(c.organisations))
  if (countries.length === 0) return null
  const max = countries[0].organisations
  const marked = countries.filter((c) => AT[c.name])
  return (
    <section className="cm" aria-labelledby="cm-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ln-wrap">
        <div className="cm-head">
          <div>
            <span className="cm-new">New</span>
            <h2 id="cm-title">Private markets in {countries.length} countries</h2>
            <p>Funds, fund managers, investors and companies, country by country. Pick a point on the map.</p>
          </div>
          <Link className="cm-cta" href="/countries">🌍 Explore countries</Link>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="World map of countries">
          <path className="cm-land" d={DOTS} />
          {marked.map((c, i) => {
            const [lon, lat] = AT[c.name]
            const r = 3 + 6 * Math.sqrt(c.organisations / max)
            const cx = x(lon)
            const cy = y(lat)
            return (
              <Link key={c.slug} href={`/countries/${c.slug}`} aria-label={`${c.name}: ${fmt(c.organisations)} organisations`}>
                {i < 12 && <circle className="cm-ring" cx={cx} cy={cy} r={r + 2} style={{ animationDelay: `${(i % 6) * 0.45}s` }} />}
                <circle className="cm-dot" cx={cx} cy={cy} r={r} />
                <circle cx={cx} cy={cy} r={r + 5} fill="transparent" />
                <text x={cx} y={cy - r - 7} textAnchor="middle">{c.name} · {fmt(c.organisations)}</text>
              </Link>
            )
          })}
        </svg>
        <div className="cm-chips">
          {countries.slice(0, 8).map((c) => <Link key={c.slug} href={`/countries/${c.slug}`}>{c.name}<b>{fmt(c.organisations)}</b></Link>)}
        </div>
      </div>
    </section>
  )
}
