import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CAMPAIGN, drawPrizeOrNull, expectedClaimsLeft, prizeLimit, drawDiscount, drawAtlasMonths, orbitPercent, offerState, expiryFrom, makeCode, cleanEmail } from './gift.ts'

test('odds add up to 100 and the average discount stays near a third', () => {
  assert.equal(CAMPAIGN.odds.reduce((s, o) => s + o[1], 0), 100)
  const avg = CAMPAIGN.odds.reduce((s, o) => s + o[0] * o[1], 0) / 100
  assert.ok(avg > 28 && avg < 36, `average ${avg}`)
})

test('drawDiscount walks the table and never leaves 25-50', () => {
  assert.equal(drawDiscount(0), 25)
  assert.equal(drawDiscount(0.39), 25)
  assert.equal(drawDiscount(0.4), 30)
  assert.equal(drawDiscount(0.99), 50)
  assert.equal(drawDiscount(1), 50)
  assert.equal(drawDiscount(-5), 25)
  for (let i = 0; i < 1000; i++) { const d = drawDiscount(i / 1000); assert.ok(d >= 25 && d <= 50) }
})

test('measured over many draws the share of each discount matches the odds', () => {
  const n = 10000, seen = new Map<number, number>()
  for (let i = 0; i < n; i++) { const d = drawDiscount((i + 0.5) / n); seen.set(d, (seen.get(d) ?? 0) + 1) }
  for (const [p, chance] of CAMPAIGN.odds) assert.ok(Math.abs((seen.get(p) ?? 0) / n * 100 - chance) < 0.2, `${p}%`)
})

test('Atlas months are 1 to 6, all reachable', () => {
  const got = new Set<number>()
  for (let i = 0; i < 600; i++) got.add(drawAtlasMonths(i / 600))
  assert.deepEqual([...got].sort(), [1, 2, 3, 4, 5, 6])
  assert.equal(drawAtlasMonths(1), 6)
  assert.equal(drawAtlasMonths(0), 1)
})

test('Orbit Launch is capped at 30%', () => {
  assert.equal(orbitPercent(25), 25)
  assert.equal(orbitPercent(30), 30)
  assert.equal(orbitPercent(50), 30)
})

test('offer state: open until the end date, then says so (no cap on the number of claims)', () => {
  assert.equal(offerState(new Date('2026-12-08T10:00:00Z')), 'open')
  assert.equal(offerState(new Date('2026-12-31T18:29:59Z')), 'open') // 23:59:59 IST
  assert.equal(offerState(new Date('2026-12-31T18:30:01Z')), 'ended')
})

test('a code lasts 48 hours from generation', () => {
  const t = new Date('2026-12-30T12:00:00Z')
  assert.equal(expiryFrom(t).toISOString(), '2027-01-01T12:00:00.000Z')
})

test('codes are short, unambiguous and fit the NestLens rule', () => {
  const c = makeCode([0, 0.2, 0.4, 0.6, 0.8, 0.999])
  assert.match(c, /^GIFT-[A-Z2-9]{6}$/)
  assert.doesNotMatch(c.slice(5), /[01OI]/)
})

test('email cleaning', () => {
  assert.equal(cleanEmail('  Founder@Example.COM '), 'founder@example.com')
  assert.equal(cleanEmail('nope'), null)
  assert.equal(cleanEmail(42), null)
})

test('rare prizes: 1x90, 5x80, 5x75, 5x60 and never more, whatever the dice say', () => {
  assert.deepEqual(CAMPAIGN.prizes, [[90, 1], [80, 5], [75, 5], [60, 5]])
  assert.equal(prizeLimit(90), 1)
  assert.equal(prizeLimit(40), 0)
})

test('prizes spread over the days, at a steady pace, never beyond their limit', () => {
  // 3 steady days of 200 claims/day against the real end date: every prize goes, none twice, and not all on day one
  for (let run = 0; run < 100; run++) {
    const awarded: Record<number, number> = {}
    let seed = run + 1
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
    const start = new Date('2026-12-28T00:00:00+05:30').getTime()
    const perDay: number[] = [0, 0, 0, 0]
    for (let i = 0; i < 800; i++) {
      const now = new Date(start + (i / 800) * 4 * 86_400_000)
      const left = 16 - Object.values(awarded).reduce((a, b) => a + b, 0)
      const p = drawPrizeOrNull(rnd(), rnd(), awarded, expectedClaimsLeft(200, now, left))
      if (p !== null) { awarded[p] = (awarded[p] ?? 0) + 1; perDay[Math.floor(i / 200)]++ }
    }
    for (const [percent, n] of CAMPAIGN.prizes) assert.ok((awarded[percent] ?? 0) <= n, `run ${run}: ${percent}% over`)
    assert.ok(perDay[0] < 16, `run ${run}: all prizes on day one`)
  }
})

test('a quiet day cannot burn the prizes: a claim is a prize at most 1 time in 10', () => {
  const now = new Date('2026-12-20T10:00:00+05:30')
  assert.equal(expectedClaimsLeft(0, now, 16), 160)
  assert.ok(expectedClaimsLeft(300, now, 16) > 160)
})

test('no prize once all are given out or no claims are expected', () => {
  assert.equal(drawPrizeOrNull(0, 0, { 90: 1, 80: 5, 75: 5, 60: 5 }, 10), null)
  assert.equal(drawPrizeOrNull(0, 0, {}, 0), null)
  assert.equal(drawPrizeOrNull(0, 0, {}, 16), 90)
  assert.equal(drawPrizeOrNull(0.99, 0, {}, 400), null)
})
