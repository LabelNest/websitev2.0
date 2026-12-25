// Logic for the fund manager tools that are not scored tests: SEBI AIF dates, fund multiples, carry waterfall, capital call, CSCRF tier.
// The recurring SEBI rules mirror NestLens Command's compliance calendar (SEBI Master Circular for AIFs, 3 Jun 2026, updated 7 Sep 2026).

export type AifCategory = 'I' | 'II' | 'III'
export interface FundDate { due: string; title: string; note: string }
export interface DateSettings { category: AifCategory; openEnded: boolean; firstClose: string | null }

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d))
const iso = (d: Date) => d.toISOString().slice(0, 10)
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000)
function addMonths(d: Date, n: number): Date {
  const t = utc(d.getUTCFullYear(), d.getUTCMonth() + 1 + n, 1)
  const last = utc(t.getUTCFullYear(), t.getUTCMonth() + 2, 0).getUTCDate()
  return utc(t.getUTCFullYear(), t.getUTCMonth() + 1, Math.min(d.getUTCDate(), last))
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

type Period = 'month' | 'quarter' | 'half' | 'year'
function periodEnds(kind: Period, from: Date, to: Date): Date[] {
  const out: Date[] = []
  for (let y = from.getUTCFullYear() - 1; y <= to.getUTCFullYear(); y++) {
    for (let m = 1; m <= 12; m++) {
      if (kind === 'quarter' && m % 3 !== 0) continue
      if (kind === 'half' && m !== 3 && m !== 9) continue
      if (kind === 'year' && m !== 3) continue
      const e = utc(y, m + 1, 0)
      if (e <= to) out.push(e)
    }
  }
  return out
}

const ONE_TIME: FundDate[] = [
  { due: '2027-01-01', title: 'Compliance officer must hold NISM Series III-C', note: 'SEBI circular, 30 Dec 2025' },
  { due: '2027-01-31', title: 'Digital accessibility audit and fixes', note: 'All SEBI registered intermediaries' },
  { due: '2027-05-13', title: 'DPDP main duties apply', note: 'DPDP Rules, 2025' },
  { due: '2027-05-31', title: 'FATCA and CRS report (Form 166)', note: 'If your AIF is a reporting financial institution' },
  { due: '2027-07-15', title: 'RBI Foreign Liabilities and Assets return', note: 'If you have outstanding foreign investment in or out' },
]

/** Everything due from `from` to `to` (both YYYY-MM-DD, inclusive), soonest first. */
export function sebiDates(s: DateSettings, from: string, to: string): FundDate[] {
  const lo = new Date(`${from}T00:00:00Z`)
  const hi = new Date(`${to}T00:00:00Z`)
  const out: FundDate[] = []
  const add = (due: Date, title: string, note: string) => { if (due >= lo && due <= hi) out.push({ due: iso(due), title, note }) }
  const each = (kind: Period, title: string, note: string, due: (e: Date) => Date, ok?: (e: Date, d: Date) => boolean) => {
    for (const e of periodEnds(kind, lo, hi)) {
      const d = due(e)
      if (!ok || ok(e, d)) add(d, `${title} (${MONTHS[e.getUTCMonth()]} ${e.getUTCFullYear()})`, note)
    }
  }
  each('quarter', 'Quarterly Activity Report to SEBI', 'SI Portal, para 21.1.2', (e) => addDays(e, 15), (e) => e.getUTCMonth() !== 2)
  each('quarter', 'Investor complaints data', 'Annexure 5 format, para 2.3.4', (e) => addDays(e, 7))
  each('year', 'Annual Activity Report to SEBI', 'SI Portal, para 21.1.1', (e) => addDays(e, 30))
  each('year', 'Compliance Test Report to trustee and sponsor', 'Annexure 14, para 21.2', (e) => addDays(e, 30))
  each('year', 'PPM audit findings to trustee and SEBI', 'Para 21.3', (e) => addMonths(e, 6))
  each('year', 'PPM changes disclosure to investors', 'Investor Charter', (e) => addMonths(e, 1))
  if (s.category !== 'III') {
    each('half', 'Valuation by independent valuer', 'Every six months unless investors agree to yearly', (e) => e)
    each('half', 'Upload NAV to the depository', 'Within 30 days of valuation, para 11.3', (e) => addDays(e, 30))
    each('year', 'Material-risk disclosure to investors', 'Within 180 days of year end', (e) => addDays(e, 180))
  } else {
    each(s.openEnded ? 'month' : 'quarter', 'NAV disclosure to investors', s.openEnded ? 'Monthly for open-ended funds' : 'Quarterly for close-ended funds', (e) => e)
    each('quarter', 'Material-risk disclosure to investors', 'Within 60 days of quarter end', (e) => addDays(e, 60))
    if (!s.openEnded) each('quarter', 'Upload NAV to the depository', 'Within 30 days of valuation, para 11.3', (e) => addDays(e, 30))
  }
  if (s.firstClose) {
    const oneYear = addMonths(new Date(`${s.firstClose}T00:00:00Z`), 12)
    each('half', 'Performance benchmarking data', 'To each benchmarking agency, para 22.4', (e) => (e.getUTCMonth() === 8 ? addDays(e, 45) : addMonths(e, 7)), (_e, d) => oneYear <= d)
  }
  for (const o of ONE_TIME) add(new Date(`${o.due}T00:00:00Z`), o.title, o.note)
  return out.sort((a, b) => a.due.localeCompare(b.due) || a.title.localeCompare(b.title))
}

export function multiples(paid: number, distributed: number, nav: number) {
  if (!(paid > 0)) return null
  return { dpi: distributed / paid, rvpi: nav / paid, tvpi: (distributed + nav) / paid }
}

/**
 * Whole-fund (European) waterfall: capital back, then preferred return compounded yearly, then full GP catch-up, then the split.
 * Simplification: all capital is treated as paid in at the start.
 */
export function waterfall(paid: number, total: number, hurdlePct: number, years: number, carryPct: number) {
  const carry = Math.min(Math.max(carryPct, 0), 99) / 100
  let left = Math.max(total, 0)
  const capital = Math.min(left, Math.max(paid, 0)); left -= capital
  const pref = Math.min(left, Math.max(paid, 0) * ((1 + Math.max(hurdlePct, 0) / 100) ** Math.max(years, 0) - 1)); left -= pref
  const catchUp = Math.min(left, (pref * carry) / (1 - carry)); left -= catchUp
  const gp = catchUp + left * carry
  return { capital, pref, catchUp, gp, lp: Math.max(total, 0) - gp }
}

export function capitalCall(callAmount: number, commitment: number, fundSize: number) {
  if (!(fundSize > 0) || commitment < 0 || commitment > fundSize) return null
  return { share: commitment / fundSize, due: (callAmount * commitment) / fundSize }
}

/** CSCRF tier of an AIF manager by total corpus of all schemes, in ₹ crore (SEBI circular of 30 Apr 2025). */
export function cscrfTier(corpusCrore: number): 'Mid-size' | 'Small-size' | 'Self-certification' {
  if (corpusCrore >= 10000) return 'Mid-size'
  return corpusCrore > 3000 ? 'Small-size' : 'Self-certification'
}
