import Link from 'next/link'
import { METRIC_KEYS, SECTIONS, SECTION_LINKS, sectionPath, type AnnualReview, type Item, type ProductStatus, type SectionId } from '@/lib/annualReviews'

const mono = { fontFamily: "'JetBrains Mono', monospace" } as const
const head = { fontFamily: "'Bricolage Grotesque', sans-serif" } as const
const STATUS: Record<ProductStatus, { bg: string; fg: string }> = {
  Live: { bg: '#DCFCE7', fg: '#166534' },
  Completed: { bg: '#E0E7FF', fg: '#3730A3' },
  Experimental: { bg: '#FEF3C7', fg: '#92400E' },
  Paused: { bg: '#E5E7EB', fg: '#374151' },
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
    <div id={id} style={{ scrollMarginTop: 84, margin: standalone ? '28px 0 16px' : '56px 0 16px', borderTop: '2px solid var(--border)', paddingTop: 18 }}>
      <div style={{ ...mono, fontSize: 10.5, letterSpacing: '.12em', color: '#9A4B1F', marginBottom: 6 }}>{sec.n}</div>
      <h2 style={{ ...head, fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', lineHeight: 1.2, color: 'var(--text)', margin: 0 }}>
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
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '16px 0 0' }}>
      <span style={{ ...mono, fontSize: 10, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text3)' }}>Reference</span>
      {SECTION_LINKS[id].map((l) => (
        <SmartLink key={l.href + l.label} href={l.href} style={{ fontSize: 13, color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 20, padding: '4px 12px', textDecoration: 'none', background: 'var(--surface)' }}>{l.label} →</SmartLink>
      ))}
    </div>
  )
}

function Items({ items, empty }: { items: Item[]; empty: string }) {
  if (items.length === 0) return <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>{empty}</p>
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14 }}>
      {items.map((c) => (
        <section key={c.title} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 22px' }}>
          <h3 style={{ ...head, fontWeight: 800, fontSize: 17, color: 'var(--text)', margin: '0 0 6px' }}>{c.title}</h3>
          <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{c.text}</p>
        </section>
      ))}
    </div>
  )
}

export function SectionBody({ r, id }: { r: AnnualReview; id: SectionId }) {
  const inProgress = r.state === 'in-progress'
  switch (id) {
    case 'letter':
      return r.letter ? (
        <div>
          {r.letter.paragraphs.map((t, i) => <p key={i} style={{ fontSize: 17, lineHeight: 1.8, color: 'var(--text2)', margin: '0 0 16px' }}>{t}</p>)}
          <p style={{ fontSize: 15.5, color: 'var(--text)', fontWeight: 600, margin: '8px 0 0' }}>{r.letter.signature}</p>
          {r.quotes && r.quotes.length > 0 && (
            <div style={{ display: 'grid', gap: 14, margin: '28px 0 0' }}>
              {r.quotes.map((q) => (
                <blockquote key={q.text} style={{ margin: 0, borderLeft: '3px solid var(--brass-line)', padding: '4px 0 4px 18px' }}>
                  <p style={{ ...head, fontSize: 20, fontWeight: 700, lineHeight: 1.45, color: 'var(--text)', margin: '0 0 6px' }}>{q.text}</p>
                  <cite style={{ fontSize: 13.5, color: 'var(--text3)', fontStyle: 'normal' }}>{q.by}</cite>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      ) : <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>{inProgress ? "The founder's letter is written at the end of the year." : "The founder's letter will be added before publication."}</p>
    case 'glance': {
      const liveCount = r.products.filter((x) => x.status === 'Live').length
      return (
        <>
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 12, margin: 0 }}>
            {METRIC_KEYS.map((m) => {
              const v = r.metrics[m.key] ?? (m.key === 'products' && liveCount > 0 ? { value: String(liveCount), note: 'Products with Live status' } : undefined)
              return (
                <div key={m.key} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderTop: '3px solid var(--brass-line)', borderRadius: 12, padding: '14px 16px' }}>
                  <dt style={{ ...mono, fontSize: 9.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 6 }}>{m.label}</dt>
                  <dd style={{ margin: 0 }}>
                    {v ? <span style={{ ...head, fontWeight: 800, fontSize: 26, letterSpacing: '-.02em', color: 'var(--text)' }}>{v.value}</span> : <span style={{ fontSize: 14, color: 'var(--text3)' }}>{inProgress ? 'Recorded in December' : 'Not recorded this year'}</span>}
                    {v?.note && <div style={{ fontSize: 12.5, lineHeight: 1.45, color: 'var(--text3)', marginTop: 4 }}>{v.note}</div>}
                  </dd>
                </div>
              )
            })}
          </dl>
          {r.asOf && <p style={{ fontSize: 13, color: 'var(--text3)', margin: '12px 0 0' }}>Figures frozen on {r.asOf}.</p>}
          {r.definitions && <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: 'var(--text3)' }}>{r.definitions.map((d) => <li key={d}>{d}</li>)}</ul>}
        </>
      )
    }
    case 'products':
      return r.products.length === 0 ? <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>Each product is listed here with its status: Completed, Live, Paused or Experimental.</p> : (
        <div style={{ display: 'grid', gap: 12 }}>
          {r.products.map((p) => (
            <section key={p.name} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 22px' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 6 }}>
                <h3 style={{ ...head, fontWeight: 800, fontSize: 18, color: 'var(--text)', margin: 0 }}>{p.href ? <SmartLink href={p.href} style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: 'var(--border)', textUnderlineOffset: 4 }}>{p.name} →</SmartLink> : p.name}</h3>
                <span style={{ ...mono, fontSize: 10, letterSpacing: '.08em', textTransform: 'uppercase', background: STATUS[p.status].bg, color: STATUS[p.status].fg, borderRadius: 20, padding: '3px 10px' }}>{p.status}</span>
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{p.text}</p>
            </section>
          ))}
        </div>
      )
    case 'data':
      return <Items items={r.data} empty="Datasets, coverage, quality and verification work." />
    case 'people':
      return (
        <>
          <Items items={r.people} empty={inProgress ? 'Who joined, teams formed and processes introduced.' : 'Not recorded this year.'} />
          <h3 style={{ ...head, fontWeight: 800, fontSize: 19, color: 'var(--text)', margin: '30px 0 12px' }}>What the team says</h3>
          {r.team.length === 0 ? (
            <p style={{ fontSize: 15.5, color: 'var(--text3)', margin: 0 }}>{inProgress ? 'In their own words: what the team thinks of the year.' : "The team's own words will be added before publication."}</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14 }}>
              {r.team.map((t) => (
                <figure key={t.name} style={{ margin: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px' }}>
                  <blockquote style={{ margin: 0, fontSize: 15.5, lineHeight: 1.7, color: 'var(--text)' }}>{t.text}</blockquote>
                  <figcaption style={{ marginTop: 12, fontSize: 13.5, color: 'var(--text3)' }}><strong style={{ color: 'var(--text)' }}>{t.name}</strong> · {t.role}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </>
      )
    case 'lessons':
      return <Items items={r.lessons} empty="What we tried, what we paused and what it taught us." />
    case 'highlights':
      return <Items items={r.highlights} empty="What shipped, what was won, what was recognised." />
    case 'next':
      return <Items items={r.next} empty="The direction for the following year." />
  }
}
