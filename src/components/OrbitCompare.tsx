import type { ApiPlan } from '@/lib/plans'
import { inr, planBullets } from '@/lib/plans'

// Orbit plans side by side: one column per plan, one row per limit. Every cell is read from the plan's text in the NestLens catalogue
// (the same bullets NestLens enforces), so this table can never drift from the product. A limit a plan does not state shows as "Custom"
// on Enterprise and a dash elsewhere.
type Row = { label: string; pick: (b: string[]) => string | null }
const find = (b: string[], re: RegExp): RegExpMatchArray | null => { for (const x of b) { const m = x.match(re); if (m) return m } return null }

const ROWS: Row[] = [
  { label: 'Team members', pick: (b) => find(b, /^(.+?) team members?$/i)?.[1] ?? null },
  { label: 'Startups', pick: (b) => find(b, /^(.+?) startups$/i)?.[1] ?? null },
  { label: 'Programmes live at a time', pick: (b) => { const m = find(b, /^(.+?) programmes? live at a time(?: \(up to (.+?) a year\))?/i); return m ? (m[2] ? `${m[1]} (up to ${m[2]} a year)` : m[1]) : null } },
  { label: 'Mentors', pick: (b) => find(b, /^(.+?) mentors$/i)?.[1] ?? null },
  { label: 'Events a year', pick: (b) => find(b, /^(.+?) events a year/i)?.[1] ?? null },
  { label: 'Hire for your own team', pick: (b) => { const m = find(b, /^Hire for your own team through Orbit: (.+)$/i); return m ? m[1].replace(/^shown, unlocks on (.+)$/i, 'Not included, opens on $1').replace(/^(\d+) roles? open at once$/i, 'Up to $1 roles open') : null } },
  { label: 'Applications a year', pick: (b) => find(b, /^(.+?) applications\/year/i)?.[1] ?? (find(b, /^unlimited applications/i) ? 'Unlimited' : null) },
  { label: 'Emails a month', pick: (b) => { const m = find(b, /emails\/year \(about (.+?) a month\)/i); return m ? m[1] : find(b, /^unlimited applications and emails/i) ? 'Unlimited' : null } },
  { label: 'Ascent data rooms included', pick: (b) => find(b, /^(.+?) Ascent data rooms? included/i)?.[1] ?? null },
  { label: 'AI briefings a month', pick: (b) => find(b, /^(.+?) AI briefings\/month/i)?.[1] ?? null },
  { label: 'Support', pick: (b) => find(b, /^(.*support.*)$/i)?.[1] ?? null },
]

export default function OrbitCompare({ plans, suited, extra }: { plans: readonly (readonly [string, ApiPlan])[]; suited?: (name: string) => string; extra?: (name: string) => string }) {
  const bullets = plans.map(([, p]) => planBullets(p))
  const rows = ROWS.map((r) => ({ label: r.label, cells: bullets.map((b, i) => r.pick(b) ?? (/enterprise/i.test(plans[i][1].name) ? 'Custom' : '—')) }))
    .filter((r) => r.cells.some((c) => c !== '—' && c !== 'Custom'))
  return (
    <div className="ln-scroll">
      <table className="ln-tbl" style={{ minWidth: 760 }}>
        <thead>
          <tr><th />{plans.map(([k, p]) => <th key={k} style={p.popular ? { color: 'var(--accent, inherit)' } : undefined}>{p.name.replace(/^Orbit\s*/, '')}</th>)}</tr>
          <tr><td className="nm">Price per year</td>{plans.map(([k, p]) => <td key={k} className="p">{inr(p.priceINR ?? 0)}</td>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => <tr key={r.label}><td className="nm">{r.label}</td>{r.cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
          {extra && plans.some(([, p]) => extra(p.name)) && <tr><td className="nm">Also includes</td>{plans.map(([k, p]) => <td key={k}>{extra(p.name)}</td>)}</tr>}
          {suited && plans.some(([, p]) => suited(p.name)) && <tr><td className="nm">Suited to</td>{plans.map(([k, p]) => <td key={k}>{suited(p.name)}</td>)}</tr>}
        </tbody>
      </table>
    </div>
  )
}
