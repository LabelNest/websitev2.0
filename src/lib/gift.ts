// Year-end gift: a visitor enters an email, a discount is drawn on the server, and a single-use NestLens coupon is issued for 48 hours.
// Pure rules only (no database, no imports) so they can be tested on their own. The campaign is one object: a later offer on the same link
// is a new key, end date, cap and odds here.

export const CAMPAIGN = {
  key: 'year-end-2026',
  /** Codes can be generated until this moment; the link itself stays live and then says the offer has ended. */
  endsAt: '2026-12-31T23:59:59+05:30',
  /** Each code is valid this long from the moment it is generated. */
  codeHours: 48,
  /** Claims allowed from one network address (stops one person using many emails). */
  perIpCap: 3,
  /** [percent off, chance in %]. Weighted to the low end; chances add up to 100. */
  odds: [[25, 40], [30, 25], [35, 15], [40, 10], [45, 6], [50, 4]] as ReadonlyArray<readonly [number, number]>,
  /** Rare prizes: [percent off, how many people in the whole campaign get it]. Hard limits, enforced in the database insert. They are spread
   *  at random across the remaining claims (see drawPrizeOrNull), so all of them are handed out by the time the cap is reached. */
  prizes: [[90, 1], [80, 5], [75, 5], [60, 5]] as ReadonlyArray<readonly [number, number]>,
  /** The Ascent plan key the coupon works on in NestLens checkout. */
  planKeys: ['founder_paid_solo'] as readonly string[],
  /** Orbit Launch never gets more than this. */
  orbitCapPercent: 30,
  /** Atlas gets no discount: this many extra months, drawn uniformly. */
  atlasMonths: [1, 6] as readonly [number, number],
} as const

/** r is a random number in [0, 1). */
export function drawDiscount(r: number, odds: ReadonlyArray<readonly [number, number]> = CAMPAIGN.odds): number {
  const total = odds.reduce((s, o) => s + o[1], 0)
  let x = Math.min(Math.max(r, 0), 0.999999999) * total
  for (const [percent, chance] of odds) {
    if (x < chance) return percent
    x -= chance
  }
  return odds[odds.length - 1][0]
}

/**
 * How many more claims to expect before the offer ends: the last 24 hours' pace carried to the end date, but never fewer than
 * 10 per prize still unclaimed, so one quiet day cannot burn the prizes at once (a claim is a prize at most 1 time in 10).
 */
export function expectedClaimsLeft(claimsLast24h: number, now: Date, prizesLeft: number, endsAt: string = CAMPAIGN.endsAt): number {
  const hoursLeft = Math.max(0, (new Date(endsAt).getTime() - now.getTime()) / 3_600_000)
  return Math.max(prizesLeft * 10, (claimsLast24h / 24) * hoursLeft)
}

/**
 * Rare-prize draw. `awarded` is how many of each prize percent are already taken, `slotsLeft` is how many more claims are expected before the end date.
 * Each claim is a prize with chance (prizes left / claims still expected), so the prizes spread out at random across the whole period.
 * Returns the prize percent, or null for an ordinary draw. r1 decides prize or not, r2 picks which prize (weighted by how many are left).
 */
export function drawPrizeOrNull(r1: number, r2: number, awarded: Readonly<Record<number, number>>, slotsLeft: number, prizes: ReadonlyArray<readonly [number, number]> = CAMPAIGN.prizes): number | null {
  const left = prizes.map(([percent, n]) => [percent, Math.max(0, n - (awarded[percent] ?? 0))] as const)
  const totalLeft = left.reduce((s, p) => s + p[1], 0)
  if (totalLeft <= 0 || slotsLeft <= 0) return null
  if (Math.min(Math.max(r1, 0), 0.999999999) * slotsLeft >= totalLeft) return null
  let x = Math.min(Math.max(r2, 0), 0.999999999) * totalLeft
  for (const [percent, n] of left) {
    if (x < n) return percent
    x -= n
  }
  return null
}

/** How many people in the whole campaign get this prize percent (0 for an ordinary discount). */
export function prizeLimit(percent: number): number {
  return CAMPAIGN.prizes.find(([p]) => p === percent)?.[1] ?? 0
}

export function drawAtlasMonths(r: number, range: readonly [number, number] = CAMPAIGN.atlasMonths): number {
  const [lo, hi] = range
  return lo + Math.floor(Math.min(Math.max(r, 0), 0.999999999) * (hi - lo + 1))
}

export function orbitPercent(percent: number): number {
  return Math.min(percent, CAMPAIGN.orbitCapPercent)
}

export type OfferState = 'open' | 'ended' | 'full'

export function offerState(now: Date): OfferState {
  if (now.getTime() > new Date(CAMPAIGN.endsAt).getTime()) return 'ended'
  return 'open'
}

export function expiryFrom(now: Date): Date {
  return new Date(now.getTime() + CAMPAIGN.codeHours * 3_600_000)
}

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no 0/O/1/I

/** Codes look like GIFT-K7M2QX and match NestLens's ^[A-Z0-9_-]+$ rule. `rs` are six random numbers in [0, 1). */
export function makeCode(rs: readonly number[]): string {
  return 'GIFT-' + rs.slice(0, 6).map(r => ALPHABET[Math.floor(Math.min(Math.max(r, 0), 0.999999999) * ALPHABET.length)]).join('')
}

export function cleanEmail(v: unknown): string | null {
  if (typeof v !== 'string') return null
  const e = v.trim().toLowerCase().slice(0, 254)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e : null
}
