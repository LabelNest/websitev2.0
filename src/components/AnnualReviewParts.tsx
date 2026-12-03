import Link from 'next/link'
import {
  METRIC_KEYS,
  SECTIONS,
  SECTION_LINKS,
  sectionPath,
  type AnnualReview,
  type Item,
  type JourneyKind,
  type Product,
  type Engine,
  type ProductStatus,
  type SectionId,
} from '@/lib/annualReviews'

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const head = { fontFamily: "'Bricolage Grotesque', sans-serif" } as const
const NAVY = '#14182B'
const BRASS = '#B8975A'
const STATUS: Record<ProductStatus, { bg: string; fg: string }> = {
  Live: { bg: '#DCFCE7', fg: '#166534' },
  Completed: { bg: '#E0E7FF', fg: '#3730A3' },
  Experimental: { bg: '#FEF3C7', fg: '#92400E' },
  Paused: { bg: '#E5E7EB', fg: '#374151' },
}
const KIND: Record<JourneyKind, { color: string; label: string }> = {
  built: { color: '#4B3FE0', label: 'Built' },
  live: { color: '#16A34A', label: 'Live' },
  pivot: { color: '#D97706', label: 'Turning point' },
  experiment: { color: '#0891B2', label: 'Experiment' },
  paused: { color: '#6B7280', label: 'Paused' },
}

export function SmartLink({ href, children, style }: { href: string; children: React.ReactNode; style?: React.CSSProperties }) {
  const external = /^https?:\/\//.test(href)
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" style={style}>{children}</a>
    : <Link href={href} style={style}>{children}</Link>
}

// Heading of one section. On the full review the title links to the section's own page;
// on the section page itself (standalone) it is plain.
export function SectionHead({ r, id, standalone }: { r: AnnualReview; id: SectionId; standalone?: boolean }) {
  const sec = SECTIONS.find((s) => s.id === id)!
  return (
    <div id={id} style={{ scrollMarginTop: 84, margin: standalone ? '28px 0 20px' : '64px 0 20px', borderTop: '2px solid var(--border)', paddingTop: 18, display: 'flex', alignItems: 'baseline', gap: 16 }}>
      <div style={{ ...head, fontSize: 44, fontWeight: 800, letterSpacing: '-.03em', color: BRASS, lineHeight: 1 }}>{sec.n}</div>
      <h2 style={{ ...head, fontWeight: 800, fontSize: 28, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--text)', margin: 0 }}>
        {standalone ? sec.title : (
          <Link href={sectionPath(r.slug, id)} style={{ color: 'inherit', textDecoration: 'none' }} title="Open this section on its own page">{sec.title} <span style={{ color: 'var(--text3)', fontWeight: 400, fontSize: 18 }}>↗</span></Link>
        )}
      </h2>
    </div>
  )
}

// Existing LabelNest pages that give background for the section.
export function ReferenceLinks({ id }: { id: SectionId }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '20px 0 0' }}>
      <span style={{ ...mono, fontSize: 10, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text3)' }}>Reference</span>
      {SECTION_LINKS[id].map((l) => (
        <SmartLink key={l.href + l.label} href={l.href} style={{ fontSize: 13, color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 20, padding: '4px 12px', textDecoration: 'none', background: 'var(--surface)' }}>{l.label} →</SmartLink>
      ))}
    </div>
  )
}

const empty = (t: string) => <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>{t}</p>
const fmt = (n: number) => n.toLocaleString('en-US')

// ---------- the founder's letter ----------

function Journey({ steps }: { steps: NonNullable<AnnualReview['journey']> }) {
  const kinds = Array.from(new Set(steps.map((s) => s.kind)))
  return (
    <figure style={{ margin: '4px 0 40px', background: NAVY, borderRadius: 18, padding: '26px 24px 22px', color: '#fff' }} aria-label="The path through the year">
      <figcaption style={{ ...mono, fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: BRASS, marginBottom: 18 }}>The path, step by step</figcaption>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '22px 14px' }}>
        {steps.map((s, i) => (
          <li key={s.name} style={{ position: 'relative' }}>
            <div style={{ position: 'relative', height: 16, marginBottom: 10 }}>
              <div style={{ position: 'absolute', left: 0, right: i === steps.length - 1 ? '60%' : -14, top: 7, height: 2, background: 'rgba(255,255,255,.2)' }} />
              <div style={{ position: 'absolute', left: 0, top: 0, width: 16, height: 16, borderRadius: '50%', background: KIND[s.kind].color, boxShadow: '0 0 0 4px rgba(255,255,255,.1)' }} />
            </div>
            <div style={{ ...head, fontSize: 17, fontWeight: 800 }}>{s.name}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(255,255,255,.72)', marginTop: 4 }}>{s.note}</div>
          </li>
        ))}
      </ol>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 20, fontSize: 12, color: 'rgba(255,255,255,.7)' }}>
        {kinds.map((k) => (
          <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: KIND[k].color, display: 'inline-block' }} />
            {KIND[k].label}
          </span>
        ))}
      </div>
    </figure>
  )
}

function Letter({ r }: { r: AnnualReview }) {
  const letter = r.letter
  if (!letter) return empty(r.state === 'in-progress' ? "The founder's letter is written at the end of the year." : "The founder's letter will be added before publication.")
  return (
    <div>
      {r.quotes?.filter((q) => q.top).map((q) => (
        <blockquote key={q.text} style={{ margin: '0 0 36px', borderLeft: `4px solid ${BRASS}`, padding: '10px 0 10px 22px' }}>
          <p style={{ ...head, fontSize: 'clamp(24px,3.4vw,32px)', fontWeight: 700, lineHeight: 1.35, letterSpacing: '-.01em', color: 'var(--text)', margin: '0 0 10px' }}>{q.text}</p>
          <cite style={{ fontSize: 13.5, color: 'var(--text3)', fontStyle: 'normal' }}>{q.by}</cite>
          {q.credit && <div style={{ fontSize: 11, color: 'var(--text3)', opacity: 0.8, marginTop: 3, letterSpacing: '.02em' }}>{q.credit}</div>}
        </blockquote>
      ))}
      {r.journey && r.journey.length > 0 && <Journey steps={r.journey} />}
      <div style={{ display: 'grid', gap: 44 }}>
        {letter.chapters.map((c, ci) => (
          <article key={c.heading} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 14 }}>
            <header style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ ...mono, fontSize: 12, letterSpacing: '.14em', color: BRASS }}>{String(ci + 1).padStart(2, '0')}</span>
              <h3 style={{ ...head, fontSize: 26, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--text)', margin: 0 }}>{c.heading}</h3>
            </header>
            {c.paragraphs.map((t, i) => (
              <p
                key={i}
                style={{ fontSize: 17.5, lineHeight: 1.85, color: 'var(--text2)', margin: 0 }}
              >
                {ci === 0 && i === 0 ? (
                  <>
                    <span style={{ ...head, float: 'left', fontSize: 66, lineHeight: '56px', fontWeight: 800, color: BRASS, margin: '4px 10px 0 0' }}>{t.charAt(0)}</span>
                    {t.slice(1)}
                  </>
                ) : t}
              </p>
            ))}
            {c.inset && (
              <figure style={{ margin: '8px 0 0', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '22px 24px' }}>
                <figcaption style={{ ...mono, fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: BRASS, marginBottom: 14 }}>{c.inset.title}</figcaption>
                <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 12 }}>
                  {c.inset.items.map((it, n) => (
                    <li key={it.name} style={{ background: it.hard ? NAVY : 'transparent', border: it.hard ? 'none' : '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', gridColumn: it.hard ? '1 / -1' : undefined }}>
                      <div style={{ ...mono, fontSize: 10.5, color: BRASS, marginBottom: 4 }}>{String(n + 1).padStart(2, '0')}</div>
                      <div style={{ ...head, fontSize: 16, fontWeight: 800, color: it.hard ? '#fff' : 'var(--text)' }}>{it.name}</div>
                      {it.note && <div style={{ fontSize: 13, lineHeight: 1.5, color: it.hard ? 'rgba(255,255,255,.75)' : 'var(--text3)', marginTop: 3 }}>{it.note}</div>}
                    </li>
                  ))}
                </ol>
                {c.inset.foot && <div style={{ ...head, fontSize: 15, fontWeight: 700, color: 'var(--text)', marginTop: 14 }}>{c.inset.foot}</div>}
              </figure>
            )}
            {c.pull && (
              <blockquote style={{ margin: '8px 0 0', background: NAVY, borderRadius: 16, padding: '26px 30px', position: 'relative' }}>
                <span aria-hidden style={{ ...head, position: 'absolute', top: 6, left: 16, fontSize: 64, lineHeight: 1, color: BRASS, opacity: 0.55 }}>“</span>
                <p style={{ ...head, fontSize: 'clamp(20px,3vw,27px)', fontWeight: 700, lineHeight: 1.4, color: '#fff', margin: '10px 0 0', letterSpacing: '-.01em' }}>{c.pull}</p>
              </blockquote>
            )}
          </article>
        ))}
      </div>
      <p style={{ ...head, fontSize: 20, color: 'var(--text)', fontWeight: 700, margin: '40px 0 0' }}>{letter.signature}</p>
      {r.quotes && r.quotes.filter((q) => !q.top).length > 0 && (
        <div style={{ display: 'grid', gap: 14, margin: '30px 0 0' }}>
          {r.quotes.filter((q) => !q.top).map((q) => (
            <blockquote key={q.text} style={{ margin: 0, borderLeft: `4px solid ${BRASS}`, padding: '6px 0 6px 20px' }}>
              <p style={{ ...head, fontSize: 24, fontWeight: 700, lineHeight: 1.4, color: 'var(--text)', margin: '0 0 6px' }}>{q.text}</p>
              <cite style={{ fontSize: 13.5, color: 'var(--text3)', fontStyle: 'normal' }}>{q.by}</cite>
              {q.credit && <div style={{ fontSize: 11, color: 'var(--text3)', opacity: 0.8, marginTop: 3, letterSpacing: '.02em' }}>{q.credit}</div>}
            </blockquote>
          ))}
        </div>
      )}
    </div>
  )
}

// ---------- charts ----------

function Card({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <figure style={{ margin: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '20px 22px' }}>
      <figcaption style={{ marginBottom: 14 }}>
        <div style={{ ...head, fontSize: 17, fontWeight: 800, color: 'var(--text)' }}>{title}</div>
        {sub && <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--text3)', marginTop: 3 }}>{sub}</div>}
      </figcaption>
      {children}
    </figure>
  )
}

function BarRows({ rows, max, color, log }: { rows: { label: string; value: number }[]; max: number; color: (i: number) => string; log?: boolean }) {
  const scale = (v: number) => (log ? Math.log10(v + 1) / Math.log10(max + 1) : v / max)
  return (
    <div role="img" aria-label={rows.map((r) => `${r.label} ${fmt(r.value)}`).join(', ')} style={{ display: 'grid', gap: 10 }}>
      {rows.map((row, i) => (
        <div key={row.label} style={{ display: 'grid', gridTemplateColumns: 'minmax(110px,150px) 1fr', gap: 12, alignItems: 'center' }}>
          <div style={{ fontSize: 13.5, color: 'var(--text2)' }}>{row.label}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ height: 22, width: `${Math.max(4, scale(row.value) * 100)}%`, background: color(i), borderRadius: 6, minWidth: 6, transition: 'width .3s' }} />
            <span style={{ ...mono, fontSize: 12.5, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap' }}>{fmt(row.value)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

const SHADES = [NAVY, '#2B3263', '#4B3FE0', '#7C6FF0', '#A99FF5', '#CFC9FA']

function EntityChart({ r }: { r: AnnualReview }) {
  if (!r.charts) return null
  const rows = r.charts.entities
  const max = Math.max(...rows.map((x) => x.value))
  return (
    <Card title="What Atlas holds" sub="Records by kind, as shown on Atlas on the date below.">
      <BarRows rows={rows} max={max} color={(i) => SHADES[i % SHADES.length]} />
    </Card>
  )
}

function LayerChart({ r }: { r: AnnualReview }) {
  if (!r.charts) return null
  const rows = r.charts.layers.map((l) => ({ label: l.label, value: l.reach }))
  const max = Math.max(...rows.map((x) => x.value))
  return (
    <Card title="Four connected layers" sub={r.charts.layersNote}>
      <BarRows rows={rows} max={max} log color={(i) => ['#4B3FE0', '#0F766E', '#7C3AED', '#C2410C'][i % 4]} />
      <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 10 }}>Bar length is on a log scale, so each step is roughly ten times the one before.</div>
    </Card>
  )
}

function SourceChart({ r }: { r: AnnualReview }) {
  if (!r.charts) return null
  const parts = r.charts.sources
  return (
    <Card title="Where the facts come from" sub="Share of the sourced facts by origin. Every fact keeps its source.">
      <div role="img" aria-label={parts.map((p) => `${p.label} ${p.share}%`).join(', ')} style={{ display: 'flex', height: 34, borderRadius: 8, overflow: 'hidden' }}>
        {parts.map((p, i) => (
          <div key={p.label} style={{ width: `${p.share}%`, background: i === 0 ? NAVY : BRASS, color: '#fff', ...mono, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.share}%</div>
        ))}
      </div>
      <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: 6 }}>
        {parts.map((p, i) => (
          <li key={p.label} style={{ display: 'flex', gap: 8, fontSize: 13.5, lineHeight: 1.5, color: 'var(--text2)' }}>
            <span style={{ width: 11, height: 11, borderRadius: 3, background: i === 0 ? NAVY : BRASS, flex: 'none', marginTop: 5 }} />
            {p.label}
          </li>
        ))}
      </ul>
    </Card>
  )
}

// ---------- at a glance ----------

function Glance({ r }: { r: AnnualReview }) {
  const inProgress = r.state === 'in-progress'
  const topProducts = r.products.filter((x) => !x.parent)
  const liveCount = topProducts.filter((x) => x.status === 'Live').length
  const hero = (['facts', 'sources', 'relationships'] as const).map((k) => ({ k, v: r.metrics[k], label: METRIC_KEYS.find((m) => m.key === k)!.label }))
  return (
    <>
      {hero.every((h) => h.v) && (
        <div style={{ background: NAVY, borderRadius: 18, padding: '28px 26px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 22, marginBottom: 16 }}>
          {hero.map((h) => (
            <div key={h.k}>
              <div style={{ ...head, fontSize: 'clamp(34px,5vw,50px)', fontWeight: 800, letterSpacing: '-.03em', color: '#fff', lineHeight: 1 }}>{h.v!.value}</div>
              <div style={{ ...mono, fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: BRASS, margin: '8px 0 4px' }}>{h.label}</div>
              {h.v!.note && <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(255,255,255,.7)' }}>{h.v!.note}</div>}
            </div>
          ))}
        </div>
      )}
      {r.charts ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 16 }}>
          <EntityChart r={r} />
          <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: `3px solid ${BRASS}`, borderRadius: 14, padding: '16px 20px' }}>
              <div style={{ ...mono, fontSize: 9.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 6 }}>Products live</div>
              <div style={{ ...head, fontSize: 40, fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>{liveCount}</div>
              <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 6 }}>of {topProducts.length} built or explored this year</div>
            </div>
            <SourceChart r={r} />
          </div>
        </div>
      ) : (
        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 12, margin: 0 }}>
          {METRIC_KEYS.map((m) => {
            const v = r.metrics[m.key] ?? (m.key === 'products' && liveCount > 0 ? { value: String(liveCount), note: 'Products with Live status' } : undefined)
            return (
              <div key={m.key} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: `3px solid ${BRASS}`, borderRadius: 12, padding: '14px 16px' }}>
                <dt style={{ ...mono, fontSize: 9.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 6 }}>{m.label}</dt>
                <dd style={{ margin: 0 }}>
                  {v ? <span style={{ ...head, fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', color: 'var(--text)' }}>{v.value}</span> : <span style={{ fontSize: 14, color: 'var(--text3)' }}>{inProgress ? 'Recorded in December' : 'Not recorded this year'}</span>}
                  {v?.note && <div style={{ fontSize: 12.5, lineHeight: 1.45, color: 'var(--text3)', marginTop: 4 }}>{v.note}</div>}
                </dd>
              </div>
            )
          })}
        </dl>
      )}
      {r.behind && r.behind.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <h3 style={{ ...head, fontWeight: 800, fontSize: 21, color: 'var(--text)', margin: '0 0 6px' }}>Behind the data</h3>
          <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--text2)', margin: '0 0 14px', maxWidth: 640 }}>The numbers above are only what you see in Atlas. This is what it took to build and keep it honest.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 12 }}>
            {r.behind.map((b) => (
              <div key={b.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: `3px solid ${BRASS}`, borderRadius: 12, padding: '16px 18px' }}>
                <div style={{ ...head, fontWeight: 800, fontSize: 30, letterSpacing: '-.02em', color: 'var(--text)', lineHeight: 1 }}>{b.value}</div>
                <div style={{ ...mono, fontSize: 9.5, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text3)', margin: '8px 0 4px' }}>{b.label}</div>
                {b.note && <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--text3)' }}>{b.note}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
      {r.asOf && <p style={{ fontSize: 13, color: 'var(--text3)', margin: '14px 0 0' }}>Figures frozen on {r.asOf}.</p>}
      {r.definitions && <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: 'var(--text3)' }}>{r.definitions.map((d) => <li key={d}>{d}</li>)}</ul>}
    </>
  )
}

// ---------- products ----------

function StatusPill({ status }: { status: ProductStatus }) {
  return <span style={{ ...mono, fontSize: 10, letterSpacing: '.08em', textTransform: 'uppercase', background: STATUS[status].bg, color: STATUS[status].fg, borderRadius: 20, padding: '3px 10px' }}>{status}</span>
}

function Icp({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginTop: 10, fontSize: 13, lineHeight: 1.5, color: 'var(--text2)' }}>
      <span style={{ ...mono, fontSize: 9.5, letterSpacing: '.1em', textTransform: 'uppercase', color: BRASS, flex: 'none' }}>Built for</span>
      <span>{text}</span>
    </div>
  )
}

function ProductCard({ p, children, big }: { p: Product; children?: React.ReactNode; big?: boolean }) {
  return (
    <section style={{ background: 'var(--surface)', border: big ? `2px solid ${BRASS}` : '1px solid var(--border)', borderRadius: 16, padding: big ? '24px 26px' : '18px 22px' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
        <h3 style={{ ...head, fontWeight: 800, fontSize: big ? 24 : 18, color: 'var(--text)', margin: 0 }}>
          {p.href ? <SmartLink href={p.href} style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: 'var(--border)', textUnderlineOffset: 4 }}>{p.name} →</SmartLink> : p.name}
        </h3>
        <StatusPill status={p.status} />
      </div>
      <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{p.text}</p>
      {p.icp && <Icp text={p.icp} />}
      {children}
    </section>
  )
}


function Engines({ engines }: { engines: Engine[] }) {
  return (
    <div style={{ marginTop: 34 }}>
      <div style={{ ...mono, fontSize: 10.5, letterSpacing: '.14em', textTransform: 'uppercase', color: BRASS, marginBottom: 6 }}>Internal engines</div>
      <h3 style={{ ...head, fontWeight: 800, fontSize: 26, color: 'var(--text)', margin: '0 0 6px' }}>The engines behind the products</h3>
      <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)', margin: '0 0 16px', maxWidth: 680 }}>Customers never log into these, but every product runs on them: one reads the world, one keeps the record, one carries our voice out.</p>
      <div style={{ display: 'grid', gap: 16 }}>
        {engines.map((e) => (
          <section key={e.name} style={{ background: NAVY, color: '#F4F0E8', borderRadius: 18, padding: '26px 28px', borderTop: `3px solid ${BRASS}` }}>
            <div style={{ ...mono, fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: BRASS }}>Engine</div>
            <h4 style={{ ...head, fontWeight: 800, fontSize: 28, margin: '4px 0 4px', color: '#F4F0E8' }}>{e.name}</h4>
            <p style={{ ...head, fontStyle: 'italic', fontSize: 17, margin: '0 0 12px', color: '#d9d2c2' }}>{e.line}</p>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, margin: '0 0 18px', color: '#e8e3d6' }}>{e.intro}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
              {e.goals.map((g, i) => (
                <div key={g.title} style={{ background: 'rgba(244,240,232,.07)', border: '1px solid rgba(244,240,232,.14)', borderRadius: 12, padding: '14px 16px' }}>
                  <div style={{ ...mono, fontSize: 10, color: BRASS, marginBottom: 4 }}>{String(i + 1).padStart(2, '0')}</div>
                  <div style={{ ...head, fontWeight: 800, fontSize: 15.5, marginBottom: 4, color: '#F4F0E8' }}>{g.title}</div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0, color: '#d9d2c2' }}>{g.text}</p>
                </div>
              ))}
            </div>
            {e.today && e.today.length > 0 && (
              <div style={{ marginTop: 18 }}>
                <div style={{ ...mono, fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: BRASS, marginBottom: 6 }}>Today</div>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6 }}>
                  {e.today.map((x) => <li key={x} style={{ fontSize: 14, lineHeight: 1.6, color: '#e8e3d6' }}>{x}</li>)}
                </ul>
              </div>
            )}
            {e.vision && (
              <div style={{ marginTop: 18, borderLeft: `3px solid ${BRASS}`, paddingLeft: 16 }}>
                <div style={{ ...mono, fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: BRASS, marginBottom: 4 }}>Where it is heading</div>
                <p style={{ fontSize: 14.5, lineHeight: 1.7, margin: 0, color: '#e8e3d6' }}>{e.vision}</p>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}

function Products({ r }: { r: AnnualReview }) {
  if (r.products.length === 0) return empty('Each product is listed here with its status: Completed, Live, Paused or Experimental.')
  const top = r.products.filter((p) => !p.parent)
  const counts = (['Live', 'Experimental', 'Completed', 'Paused'] as ProductStatus[]).map((s) => ({ s, n: top.filter((p) => p.status === s).length })).filter((x) => x.n > 0)
  return (
    <>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
        {counts.map((c) => (
          <div key={c.s} style={{ background: STATUS[c.s].bg, color: STATUS[c.s].fg, borderRadius: 12, padding: '8px 16px', display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ ...head, fontSize: 26, fontWeight: 800 }}>{c.n}</span>
            <span style={{ ...mono, fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase' }}>{c.s}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 14 }}>
        {top.map((p) => {
          const kids = r.products.filter((k) => k.parent === p.name)
          if (kids.length === 0) return <ProductCard key={p.name} p={p} />
          return (
            <div key={p.name} style={{ gridColumn: '1 / -1' }}>
              <ProductCard p={p} big>
                <div style={{ ...mono, fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', margin: '20px 0 10px' }}>Inside {p.name.replace(/^NestLens /, '')}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 12 }}>
                  {kids.map((k) => (
                    <div key={k.name} style={{ background: 'var(--bg, transparent)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 6 }}>
                        <h4 style={{ ...head, fontSize: 16, fontWeight: 800, margin: 0, color: 'var(--text)' }}>{k.href ? <SmartLink href={k.href} style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: 'var(--border)', textUnderlineOffset: 4 }}>{k.name} →</SmartLink> : k.name}</h4>
                        <StatusPill status={k.status} />
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text2)', margin: 0 }}>{k.text}</p>
                      {k.icp && <Icp text={k.icp} />}
                    </div>
                  ))}
                </div>
              </ProductCard>
            </div>
          )
        })}
      </div>
      {r.engines && r.engines.length > 0 && <Engines engines={r.engines} />}
    </>
  )
}

// ---------- cards for the other sections ----------

type Variant = 'figure' | 'numbered' | 'highlight' | 'path' | 'plain' | 'row'

function Items({ items, emptyText, variant = 'plain' }: { items: Item[]; emptyText: string; variant?: Variant }) {
  if (items.length === 0) return empty(emptyText)
  if (variant === 'row') {
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        {items.map((c, i) => (
          <section key={c.title} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '8px 28px', background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: `4px solid ${BRASS}`, borderRadius: 14, padding: '18px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flex: '1 1 240px', maxWidth: 320 }}>
              <span style={{ ...mono, fontSize: 12, letterSpacing: '.12em', color: BRASS }}>{String(i + 1).padStart(2, '0')}</span>
              <h3 style={{ ...head, fontWeight: 800, fontSize: 17.5, lineHeight: 1.3, color: 'var(--text)', margin: 0 }}>{c.title}</h3>
            </div>
            <p style={{ flex: '3 1 340px', fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{c.text}</p>
          </section>
        ))}
      </div>
    )
  }
  const cols = variant === 'figure' ? 'repeat(auto-fit,minmax(190px,1fr))' : variant === 'path' ? 'repeat(auto-fit,minmax(220px,1fr))' : variant === 'numbered' ? 'repeat(auto-fit,minmax(300px,1fr))' : 'repeat(auto-fit,minmax(260px,1fr))'
  return (
    <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 14 }}>
      {items.map((c, i) => (
        <section
          key={c.title}
          style={{
            position: 'relative',
            background: variant === 'highlight' && i === 0 ? NAVY : 'var(--surface)',
            border: variant === 'highlight' && i === 0 ? 'none' : '1px solid var(--border)',
            borderTop: variant === 'highlight' ? `3px solid ${BRASS}` : undefined,
            borderRadius: 16,
            padding: '20px 22px',
          }}
        >
          {variant === 'figure' && c.figure && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ ...head, fontSize: 38, fontWeight: 800, letterSpacing: '-.03em', color: 'var(--text)', lineHeight: 1 }}>{c.figure}</div>
              {c.figureLabel && <div style={{ ...mono, fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: BRASS, marginTop: 6 }}>{c.figureLabel}</div>}
            </div>
          )}
          {variant === 'numbered' && <div style={{ ...head, fontSize: 40, fontWeight: 800, color: BRASS, opacity: 0.9, lineHeight: 1, marginBottom: 8 }}>{String(i + 1).padStart(2, '0')}</div>}
          {variant === 'path' && <div style={{ ...mono, fontSize: 11, letterSpacing: '.14em', color: BRASS, marginBottom: 8 }}>NEXT {i + 1} →</div>}
          <h3 style={{ ...head, fontWeight: 800, fontSize: 17.5, lineHeight: 1.3, color: variant === 'highlight' && i === 0 ? '#fff' : 'var(--text)', margin: '0 0 8px' }}>{c.title}</h3>
          <p style={{ fontSize: 14.5, lineHeight: 1.65, color: variant === 'highlight' && i === 0 ? 'rgba(255,255,255,.8)' : 'var(--text2)', margin: 0 }}>{c.text}</p>
        </section>
      ))}
    </div>
  )
}

export function SectionBody({ r, id }: { r: AnnualReview; id: SectionId }) {
  const inProgress = r.state === 'in-progress'
  switch (id) {
    case 'letter':
      return <Letter r={r} />
    case 'glance':
      return <Glance r={r} />
    case 'products':
      return <Products r={r} />
    case 'data':
      return (
        <div style={{ display: 'grid', gap: 16 }}>
          <Items items={r.data} variant="figure" emptyText="Datasets, coverage, quality and verification work." />
          {r.charts && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 16 }}>
              <LayerChart r={r} />
              <SourceChart r={r} />
            </div>
          )}
        </div>
      )
    case 'people':
      return (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap', margin: '0 0 26px', padding: '18px 22px', background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: `4px solid ${BRASS}`, borderRadius: 14 }}>
            <p style={{ ...head, margin: 0, fontSize: 'clamp(18px,2.4vw,23px)', fontWeight: 800, letterSpacing: '-.01em', color: 'var(--text)', lineHeight: 1.3 }}>People we hired for potential, not pedigree.</p>
            <Link href="/team" style={{ fontSize: 14, fontWeight: 600, color: BRASS, textDecoration: 'none', whiteSpace: 'nowrap' }}>Meet the team →</Link>
          </div>
          <Items items={r.people} variant="row" emptyText={inProgress ? 'Who joined, teams formed and processes introduced.' : 'Not recorded this year.'} />
          <h3 style={{ ...head, fontWeight: 800, fontSize: 21, color: 'var(--text)', margin: '34px 0 14px' }}>What the team says</h3>
          {r.team.length === 0 ? empty(inProgress ? 'In their own words: what the team thinks of the year.' : "The team's own words will be added before publication.") : (
            <div style={{ display: 'grid', gap: 14 }}>
              {r.team.map((t) => (
                <figure key={t.name} style={{ margin: 0, display: 'flex', flexWrap: 'wrap', gap: '10px 28px', alignItems: 'flex-start', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '20px 24px' }}>
                  <figcaption style={{ flex: '1 1 200px', maxWidth: 260, fontSize: 13.5, color: 'var(--text3)' }}>
                    <span aria-hidden style={{ ...head, fontSize: 40, lineHeight: 0.6, color: BRASS, display: 'block', marginBottom: 6 }}>“</span>
                    <strong style={{ color: 'var(--text)', display: 'block', fontSize: 15 }}>{t.name}</strong>{t.role}
                  </figcaption>
                  <blockquote style={{ flex: '3 1 340px', margin: 0, fontSize: 15.5, lineHeight: 1.7, color: 'var(--text)' }}>{t.text}</blockquote>
                </figure>
              ))}
            </div>
          )}
        </>
      )
    case 'lessons':
      return <Items items={r.lessons} variant="numbered" emptyText="What we tried, what we paused and what it taught us." />
    case 'highlights':
      return <Items items={r.highlights} variant="highlight" emptyText="What shipped, what was won, what was recognised." />
    case 'next':
      return <Items items={r.next} variant="path" emptyText="The direction for the following year." />
  }
}
